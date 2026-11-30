import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function AuthScreen() {
  const { user, loading, signInDemo, signOut } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [isSigningUp, setIsSigningUp] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Placeholder: Firebase integration would go here.
    // For demo we just sign in as guest with provided displayName.
    if (isSigningUp && displayName) {
      // simulate account creation
    }
    signInDemo();
  };

  if (loading) return <div className="flex items-center justify-center h-screen text-hud-text">Loading…</div>;
  if (user) {
    return (
      <div className="flex items-center justify-center h-screen text-hud-text">
        <Card title="Welcome, {user.displayName}">
          <Button onClick={signOut}>Sign Out</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-hud-void">
      <Card title={isSigningUp ? 'Sign Up' : 'Sign In'} className="w-full max-w-md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} type="email" />
          <Input placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} type="password" />
          {isSigningUp && (
            <Input placeholder="Gamer Tag / Display Name" value={displayName} onChange={e => setDisplayName(e.target.value)} />
          )}
          <Button type="submit">{isSigningUp ? 'Create Account' : 'Sign In'}</Button>
          <Button variant="secondary" onClick={() => setIsSigningUp(!isSigningUp)}>
            {isSigningUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </Button>
          <Button variant="secondary" onClick={signInDemo}>Enter Command Deck (Demo)</Button>
        </form>
      </Card>
    </div>
  );
}
