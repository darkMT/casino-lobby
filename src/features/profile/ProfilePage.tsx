import React, { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  useGetUserProfileQuery,
  useUpdateUserProfileMutation,
} from "./profileApi";
import type { UserProfile } from "../../types/profile";
import { Spinner } from "../../components/UI/Spinner";

interface ProfileFormProps {
  profile: UserProfile;
}

const ProfileForm: React.FC<ProfileFormProps> = ({ profile }) => {
  const [updateProfile, { isLoading: isSaving, isSuccess, reset }] =
    useUpdateUserProfileMutation();

  const [username, setUsername] = useState(profile.username);
  const [email, setEmail] = useState(profile.email);
  const [currency, setCurrency] = useState<UserProfile["currency"]>(
    profile.currency,
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await updateProfile({
      username: username.trim(),
      email: email.trim(),
      currency,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-3 transition-colors md:p-5 dark:border-slate-800 dark:bg-[#14181c]"
    >
      <div>
        <label
          htmlFor="profile-username"
          className="mb-1.5 block text-left text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Username
        </label>
        <input
          id="profile-username"
          type="text"
          value={username}
          onChange={(e) => {
            if (isSuccess) reset();
            setUsername(e.target.value);
          }}
          required
          className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0f1317] dark:text-white dark:focus:bg-[#0f1317]"
        />
      </div>

      <div>
        <label
          htmlFor="profile-email"
          className="mb-1.5 block text-left text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Email Address
        </label>
        <input
          id="profile-email"
          type="email"
          value={email}
          onChange={(e) => {
            if (isSuccess) reset();
            setEmail(e.target.value);
          }}
          required
          className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0f1317] dark:text-white dark:focus:bg-[#0f1317]"
        />
      </div>

      <div>
        <label
          htmlFor="profile-currency"
          className="mb-1.5 block text-left text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Preferred Currency
        </label>
        <select
          id="profile-currency"
          value={currency}
          onChange={(e) => {
            if (isSuccess) reset();
            setCurrency(e.target.value as UserProfile["currency"]);
          }}
          className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#0f1317] dark:text-white dark:focus:bg-[#0f1317]"
        >
          <option value="EUR">EUR (€)</option>
          <option value="USD">USD ($)</option>
          <option value="GBP">GBP (£)</option>
        </select>
      </div>

      <div className="flex items-center justify-between pt-2">
        {isSuccess ? (
          <span
            role="status"
            className="text-xs font-semibold text-emerald-600 dark:text-emerald-400"
          >
            Profile updated successfully.
          </span>
        ) : (
          <span />
        )}

        <button
          type="submit"
          disabled={isSaving}
          className="cursor-pointer rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </form>
  );
};

export const ProfilePage: React.FC = () => {
  const { data: profile, isLoading, isError } = useGetUserProfileQuery();

  if (isLoading) {
    return (
      <div className="flex min-h-[280px] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-center text-sm text-rose-700 dark:text-rose-300"
      >
        Unable to load user profile right now.
      </div>
    );
  }

  const formKey = `${profile.id}-${profile.username}-${profile.email}-${profile.currency}`;
  const initials = profile.username.trim().slice(0, 2).toUpperCase() || "??";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-col items-start gap-3">
        <Link
          to="/"
          className="flex items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none dark:border-slate-700 dark:bg-[#181c20] dark:text-slate-200 dark:hover:bg-[#23292f]"
        >
          <span>‹</span> <span>Back to Lobby</span>
        </Link>
        <div>
          <h1 className="text-left text-xl font-extrabold text-slate-900 dark:text-white">
            Account Profile
          </h1>
          <p className="text-left text-xs text-slate-500 dark:text-slate-400">
            Manage your player details and preferred currency
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3 transition-colors md:p-5 dark:border-slate-800 dark:bg-[#14181c]">
        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-lg font-black text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">
            {initials}
          </div>
          <div>
            <p className="text-left text-base font-bold text-slate-900 dark:text-white">
              {profile.username}
            </p>
            <p className="text-left text-xs text-slate-500 dark:text-slate-400">
              Player ID: {profile.id}
            </p>
          </div>
        </div>

        <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-800 dark:text-amber-300">
          {profile.vipLevel} VIP
        </span>
      </div>

      <ProfileForm key={formKey} profile={profile} />
    </div>
  );
};
