const DEFAULT_TIMEOUT_MS = 15000;
const TUTOR_TIMEOUT_MS = 30000;

let authTokenProvider = null;

/**
 * Normalized API error for HTTP, network, timeout, and validation failures.
 */
export class ApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR', details = null, isNetworkError = false, isTimeout = false } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
    this.isNetworkError = isNetworkError;
    this.isTimeout = isTimeout;
  }
}

/**
 * Register an async token getter (e.g., `() => auth.currentUser?.getIdToken()`)
 * without coupling this module to `firebase.js`.
 */
export function setAuthTokenProvider(providerFn) {
  if (providerFn !== null && typeof providerFn !== 'function') {
    throw new TypeError('setAuthTokenProvider expects a function or null.');
  }
  authTokenProvider = providerFn;
}

function getBaseUrl() {
  const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};
  const raw = env.VITE_API_BASE_URL || env.VITE_FIREBASE_FUNCTIONS_URL || '/api';
  return String(raw).replace(/\/+$/, '');
}

function buildUrl(endpoint) {
  if (/^https?:\/\//i.test(endpoint)) {
    return endpoint;
  }
  const base = getBaseUrl();
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${base}${path}`;
}

function friendlyStatusMessage(status) {
  switch (status) {
    case 400:
      return 'Invalid request payload. Please verify your inputs and try again.';
    case 401:
      return 'Your session has expired. Please sign in again to continue.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return 'Requested quest endpoint was not found.';
    case 408:
      return 'The server took too long to respond. Please try again.';
    case 429:
      return 'Too many requests right now. Give the HUD a moment and retry.';
    default:
      return status >= 500
        ? 'FinQuest servers hit a temporary snag. Please try again shortly.'
        : 'Request failed. Please try again.';
  }
}

async function resolveBearerToken(explicitToken) {
  if (explicitToken) return explicitToken;
  if (!authTokenProvider) return null;

  try {
    return await authTokenProvider();
  } catch (err) {
    throw new ApiError('Unable to retrieve authentication token.', {
      code: 'AUTH_TOKEN_ERROR',
      details: err,
    });
  }
}

async function parseResponseBody(response) {
  const contentType = response.headers.get('content-type') || '';
  if (response.status === 204) return null;

  if (contentType.includes('application/json')) {
    try {
      return await response.json();
    } catch {
      return null;
    }
  }

  try {
    const text = await response.text();
    return text ? { message: text } : null;
  } catch {
    return null;
  }
}

/**
 * Core fetch wrapper for Firebase Cloud Functions / REST endpoints.
 */
export async function apiRequest(
  endpoint,
  {
    method = 'POST',
    body,
    headers = {},
    token,
    timeoutMs = DEFAULT_TIMEOUT_MS,
    signal,
  } = {}
) {
  const controller = new AbortController();
  let timedOut = false;

  const onExternalAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', onExternalAbort, { once: true });
  }

  const timeoutId =
    timeoutMs > 0
      ? setTimeout(() => {
          timedOut = true;
          controller.abort();
        }, timeoutMs)
      : null;

  try {
    const bearerToken = await resolveBearerToken(token);
    const requestHeaders = {
      Accept: 'application/json',
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(bearerToken ? { Authorization: `Bearer ${bearerToken}` } : {}),
      ...headers,
    };

    const response = await fetch(buildUrl(endpoint), {
      method,
      headers: requestHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    const data = await parseResponseBody(response);

    if (!response.ok) {
      const serverMessage =
        data?.error?.message ||
        (typeof data?.error === 'string' ? data.error : null) ||
        data?.message ||
        friendlyStatusMessage(response.status);

      throw new ApiError(serverMessage, {
        status: response.status,
        code: data?.error?.code || data?.code || `HTTP_${response.status}`,
        details: data,
      });
    }

    return data;
  } catch (err) {
    if (err instanceof ApiError) {
      throw err;
    }

    if (err?.name === 'AbortError') {
      if (timedOut) {
        throw new ApiError('Request timed out. Please check your connection and try again.', {
          status: 408,
          code: 'REQUEST_TIMEOUT',
          isTimeout: true,
        });
      }
      throw new ApiError('Request was cancelled.', {
        code: 'REQUEST_ABORTED',
      });
    }

    throw new ApiError(
      'Unable to reach FinQuest servers. Please check your internet connection.',
      {
        code: 'NETWORK_ERROR',
        details: err,
        isNetworkError: true,
      }
    );
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
    if (signal) signal.removeEventListener('abort', onExternalAbort);
  }
}

function assertPositiveAmount(value, fieldName) {
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) {
    throw new ApiError(`${fieldName} must be a positive number.`, {
      status: 400,
      code: 'VALIDATION_ERROR',
    });
  }
  return num;
}

function postEndpoint(endpoint, payload, options = {}) {
  return apiRequest(endpoint, {
    ...options,
    method: 'POST',
    body: payload,
  });
}

/**
 * Ask the FinQuest Gemini AI Tutor a personal finance question.
 */
export async function askGeminiTutor(
  { prompt, history = [], context = {}, userId } = {},
  options = {}
) {
  const trimmedPrompt = typeof prompt === 'string' ? prompt.trim() : '';
  if (!trimmedPrompt) {
    throw new ApiError('Please enter a question for the AI Tutor.', {
      status: 400,
      code: 'VALIDATION_ERROR',
    });
  }

  return postEndpoint(
    '/askGeminiTutor',
    {
      prompt: trimmedPrompt,
      history: Array.isArray(history) ? history : [],
      context,
      ...(userId ? { userId } : {}),
    },
    { timeoutMs: TUTOR_TIMEOUT_MS, ...options }
  );
}

/**
 * Submit completed quiz answers for grading and XP rewards.
 */
export async function submitQuiz(
  { quizId, answers, userId, timeTakenSec } = {},
  options = {}
) {
  if (!quizId) {
    throw new ApiError('quizId is required to submit a quiz.', {
      status: 400,
      code: 'VALIDATION_ERROR',
    });
  }
  if (!answers || (Array.isArray(answers) && answers.length === 0)) {
    throw new ApiError('Please answer at least one question before submitting.', {
      status: 400,
      code: 'VALIDATION_ERROR',
    });
  }

  return postEndpoint(
    '/submitQuiz',
    {
      quizId,
      answers,
      ...(userId ? { userId } : {}),
      ...(Number.isFinite(Number(timeTakenSec))
        ? { timeTakenSec: Math.max(0, Number(timeTakenSec)) }
        : {}),
    },
    options
  );
}

/**
 * Award XP to a student profile for completing lessons, streaks, or budget quests.
 */
export async function awardXP(
  { userId, amount, source = 'quest', metadata = {} } = {},
  options = {}
) {
  const validAmount = assertPositiveAmount(amount, 'XP amount');

  return postEndpoint(
    '/awardXP',
    {
      ...(userId ? { userId } : {}),
      amount: validAmount,
      source,
      metadata,
    },
    options
  );
}

/**
 * Create a new ₹ savings goal quest.
 */
export async function createSavingsGoal(
  { userId, title, targetAmount, currentAmount = 0, deadline, category = 'general' } = {},
  options = {}
) {
  const cleanTitle = typeof title === 'string' ? title.trim() : '';
  if (!cleanTitle) {
    throw new ApiError('Goal title is required.', {
      status: 400,
      code: 'VALIDATION_ERROR',
    });
  }

  const validTarget = assertPositiveAmount(targetAmount, 'Target amount');
  const safeCurrent = Math.max(0, Number(currentAmount) || 0);

  return postEndpoint(
    '/createSavingsGoal',
    {
      ...(userId ? { userId } : {}),
      title: cleanTitle,
      targetAmount: validTarget,
      currentAmount: safeCurrent,
      ...(deadline ? { deadline } : {}),
      category,
    },
    options
  );
}

/**
 * Log a ₹ contribution toward an existing savings goal.
 */
export async function addSavingsContribution(
  { goalId, userId, amount, note = '' } = {},
  options = {}
) {
  if (!goalId) {
    throw new ApiError('goalId is required to log a contribution.', {
      status: 400,
      code: 'VALIDATION_ERROR',
    });
  }

  const validAmount = assertPositiveAmount(amount, 'Contribution amount');

  return postEndpoint(
    '/addSavingsContribution',
    {
      goalId,
      ...(userId ? { userId } : {}),
      amount: validAmount,
      note: typeof note === 'string' ? note.trim() : '',
    },
    options
  );
}

export default {
  ApiError,
  setAuthTokenProvider,
  apiRequest,
  askGeminiTutor,
  submitQuiz,
  awardXP,
  createSavingsGoal,
  addSavingsContribution,
};
