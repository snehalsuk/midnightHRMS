import React from "react";
import { User, AppView } from "../types";

interface HeaderProps {
  user: User;
  setView: (view: AppView) => void;
  setDocType?: (doctype: string) => void;
  setDocName?: (name: string | null) => void;
  onNavigate?: () => void;
  onMenuClick?: () => void;
  onSearchClick?: () => void;
}

import GlobalSearch from "../src/components/GlobalSearch";
import Notifications from "../src/components/Notifications";
import { useTheme } from "../src/context/ThemeContext";

const Header: React.FC<HeaderProps> = ({
  user,
  setView,
  setDocType,
  setDocName,
  onNavigate,
  onMenuClick,
  onSearchClick,
}) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 flex-shrink-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-4 md:px-8 z-30 transition-colors">
      <div className="md:hidden flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="w-10 h-10 flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-50 hover:text-blue-600 transition-colors"
        >
          <i className="fas fa-bars text-lg"></i>
        </button>
        <div className="w-8 h-8 flex items-center justify-center">
          <img
            src="/midnightsun_logo.png"
            alt="Logo"
            className="w-full h-full object-contain"
          />
        </div>
        <span className="text-lg font-black text-slate-900 dark:text-white hidden sm:block">
          MHR
        </span>
      </div>

      <div className="hidden md:flex flex-1 max-w-md">
        <GlobalSearch
          setView={setView}
          setDocType={setDocType}
          setDocName={setDocName}
          onNavigate={onNavigate}
        />
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button
          onClick={onSearchClick}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-blue-600 transition-colors"
        >
          <i className="fas fa-search text-lg"></i>
        </button>

        <button
          onClick={toggleTheme}
          className="w-10 h-10 flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-blue-600 transition-colors"
        >
          <i
            className={`fas ${theme === "dark" ? "fa-sun" : "fa-moon"} text-lg`}
          ></i>
        </button>

        <Notifications />

        <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-700 mx-1 hidden md:block"></div>

        <button
          onClick={() => setView(AppView.PROFILE)}
          className="flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-700 p-1 rounded-xl transition-colors"
        >
          <div className="hidden md:block text-right">
            <p className="text-xs font-bold text-slate-900 dark:text-white">
              {user.name}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              {user.role}
            </p>
          </div>
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-lg object-cover ring-2 ring-blue-50"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;
