import React, { useEffect, useState } from "react";
import { httpsCallable } from "firebase/functions";
import { functions } from "../services/firebase";
import { useAuth } from "../context/AuthContext";
import { Trophy, Award } from "lucide-react";

export default function Leaderboard() {
  const { currentUser } = useAuth();
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBoard = async () => {
      try {
        const getLeaderboard = httpsCallable(functions, "getLeaderboard");
        const res = await getLeaderboard();
        setLeaders(res.data.leaders || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBoard();
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400">
          <Trophy className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-50">Student Leaderboard</h1>
          <p className="text-sm text-slate-400">Top financial learners ranked by verified XP.</p>
        </div>
      </div>

      <div className="bg-[#17233B] border border-slate-800 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-400">Loading rankings...</div>
        ) : (
          <table className="w-full text-left">
            <thead className="bg-[#111A2E] text-xs uppercase text-slate-400">
              <tr>
                <th className="py-3.5 px-5">Rank</th>
                <th className="py-3.5 px-5">Learner</th>
                <th className="py-3.5 px-5">Level</th>
                <th className="py-3.5 px-5">Badges</th>
                <th className="py-3.5 px-5 text-right">Total XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-sm">
              {leaders.map((user) => {
                const isMe = currentUser?.uid === user.uid;
                return (
                  <tr key={user.uid} className={isMe ? "bg-violet-500/10" : "hover:bg-slate-800/40"}>
                    <td className="py-4 px-5 font-bold text-amber-400">#{user.rank}</td>
                    <td className="py-4 px-5 font-semibold text-slate-100">
                      {user.name} {isMe && <span className="ml-2 text-xs text-cyan-400">(You)</span>}
                    </td>
                    <td className="py-4 px-5 text-slate-300">
                      Lvl {user.level} • {user.levelTitle}
                    </td>
                    <td className="py-4 px-5 text-slate-300">
                      <span className="inline-flex items-center gap-1">
                        <Award className="w-4 h-4 text-violet-400" /> {user.achievementCount}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right font-bold text-cyan-400">{user.totalXP} XP</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
