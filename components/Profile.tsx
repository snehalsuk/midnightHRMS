import React from "react";
import { User, AppView } from "../types";

interface ProfileProps {
  user: User;
  onLogout: () => void;
  setView: (view: AppView) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout, setView }) => {
  const handleSignOut = async () => {
    // onLogout prop is now connected to useFrappeAuth().logout() in App.tsx
    onLogout();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden transition-colors">
        <div className="h-32 bg-blue-600 dark:bg-blue-700"></div>
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-2xl border-4 border-white dark:border-slate-800 object-cover shadow-lg transition-colors"
            />
            <button className="px-4 py-2 bg-slate-900 dark:bg-slate-700 text-white text-xs font-bold rounded-xl shadow-sm hover:bg-slate-800 dark:hover:bg-slate-600 transition-all">
              Edit Profile
            </button>
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              {user.name}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              {user.role} • {user.department}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl transition-colors">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">
                Employee ID
              </p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {user.id}
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-2xl transition-colors">
              <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-1">
                Email
              </p>
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                {user.email}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm divide-y divide-slate-100 dark:divide-slate-700 transition-colors">
        <button
          onClick={() => setView(AppView.HELP)}
          className="w-full flex items-center justify-between p-6 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-400 rounded-xl flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              <i className="fas fa-question-circle"></i>
            </div>
            <div className="text-left">
              <p className="font-bold text-slate-800 dark:text-white text-sm">
                Help & User Guide
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tutorials and feature explanations
              </p>
            </div>
          </div>
          <i className="fas fa-chevron-right text-slate-300 dark:text-slate-600"></i>
        </button>

        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-4 p-6 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all text-red-600 dark:text-red-400"
        >
          <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-xl flex items-center justify-center">
            <i className="fas fa-sign-out-alt"></i>
          </div>
          <span className="font-bold text-sm">Sign Out from Frappe</span>
        </button>
      </div>

      <div className="text-center">
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          MHR Version 2.4.1 (Frappe Native)
        </p>
      </div>
    </div>
  );
};

export default Profile;
