import React, { useEffect, useState } from "react";
import { httpsCallable } from "firebase/functions";
import { functions } from "../services/firebase";
import AchievementCard from "../components/AchievementCard";

export default function Achievements() {
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBadges = async () => {
      try {
        const getAchievements = httpsCallable(functions, "getAchievements");
        const res = await getAchievements();
        setBadges(res.data.achievements || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBadges();
  }, []);

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">Achievements & Badges</h1>
        <p className="text-sm text-slate-400">
          Unlocked {unlockedCount} of {badges.length} milestones
        </p>
      </div>

      {loading ? (
        <div className="text-slate-400">Loading achievements...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {badges.map((badge) => (
            <AchievementCard key={badge.id} badge={badge} />
          ))}
        </div>
      )}
    </div>
  );
}
