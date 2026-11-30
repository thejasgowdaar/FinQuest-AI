import React, { useState, useEffect } from 'react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';

const DEFAULT_PROFILE = {
  displayName: 'Demo Player',
  bio: 'Financial explorer in the FinQuest universe.',
  budget: 10000,
  risk: 'Medium',
  xp: 450,
  level: 2,
  rankTitle: 'Budget Apprentice',
  nextLevelXp: 600,
};

export default function Profile() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [editMode, setEditMode] = useState(false);

  // Load saved profile from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('profile'));
    if (saved) setProfile(saved);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
  };

  const saveProfile = () => {
    localStorage.setItem('profile', JSON.stringify(profile));
    setEditMode(false);
  };

  const xpPercent = Math.min(100, (profile.xp / profile.nextLevelXp) * 100);

  return (
    <div className="max-w-2xl mx-auto p-4 space-y-6">
      <Card title="Player Profile" className="bg-hud-panel/70">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-hud-abyss flex items-center justify-center text-hud-violet-bright font-display text-2xl">
            {profile.displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-xl font-display text-hud-text">{profile.displayName}</h2>
            <p className="text-sm text-hud-muted">{profile.rankTitle}</p>
          </div>
        </div>
        <ProgressBar percent={xpPercent} color="bg-hud-violet" />
        <p className="mt-2 text-sm text-hud-muted">XP: {profile.xp} / {profile.nextLevelXp}</p>
        {editMode ? (
          <div className="mt-4 space-y-3">
            <Input name="displayName" placeholder="Gamer Tag" value={profile.displayName} onChange={handleChange} />
            <Input name="bio" placeholder="Bio" value={profile.bio} onChange={handleChange} />
            <Input name="budget" placeholder="Monthly Budget (₹)" type="number" value={profile.budget} onChange={handleChange} />
            <Input name="risk" placeholder="Risk Preference" value={profile.risk} onChange={handleChange} />
            <div className="flex space-x-2">
              <Button onClick={saveProfile}>Save</Button>
              <Button variant="secondary" onClick={() => setEditMode(false)}>Cancel</Button>
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-hud-muted">{profile.bio}</p>
            <p className="mt-2 text-hud-muted">Monthly Budget: ₹{profile.budget}</p>
            <p className="text-hud-muted">Risk Preference: {profile.risk}</p>
            <Button className="mt-3" onClick={() => setEditMode(true)}>Edit Profile</Button>
          </div>
        )}
      </Card>
    </div>
  );
}
