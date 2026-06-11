
import React, { useState } from "react";
import { AppView } from "../types";
import { NavMenu, NavSubMenu, NavTab } from "../src/config/navigation";
import { useModule } from "../src/context/ModuleProvider";

interface SidebarProps {
  activeView: AppView;
  setView: (view: AppView) => void;
  setDocType: (doctype: string | null) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setView, setDocType }) => {
  const { modules: navigationConfig } = useModule();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const [expandedSubMenus, setExpandedSubMenus] = useState<string[]>([]);

  const toggleMenu = (label: string) => {
    setExpandedMenus((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const toggleSubMenu = (label: string) => {
    setExpandedSubMenus((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleTabClick = (tab: NavTab) => {
    if (tab.view) {
      setView(tab.view);
      setDocType(null);
    } else {
      setView(AppView.GENERIC);
      setDocType(tab.doctype);
    }
  };

  const renderTab = (tab: NavTab) => (
    <button
      key={tab.label}
      onClick={() => handleTabClick(tab)}
      className={`w-full text-left pl-10 pr-4 py-2 text-xs font-medium rounded-lg transition-colors ${
        activeView === AppView.GENERIC && tab.doctype // Simplified check
          ? "text-blue-600 bg-blue-50 dark:bg-slate-700/50 dark:text-blue-400"
          : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700"
      }`}
    >
      {tab.label}
    </button>
  );

  const renderSubMenu = (submenu: NavSubMenu) => {
    const isExpanded = expandedSubMenus.includes(submenu.label);
    return (
      <div key={submenu.label} className="pl-4">
        <button
          onClick={() => toggleSubMenu(submenu.label)}
          className="w-full flex items-center justify-between px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <span>{submenu.label}</span>
          <i
            className={`fas fa-chevron-right text-[10px] transition-transform ${
              isExpanded ? "rotate-90" : ""
            }`}
          ></i>
        </button>
        {isExpanded && <div className="space-y-1">{submenu.tabs.map(renderTab)}</div>}
      </div>
    );
  };

  const renderMenu = (menu: NavMenu) => {
    const isExpanded = expandedMenus.includes(menu.label);
    return (
      <div key={menu.label} className="space-y-1">
        <button
          onClick={() => toggleMenu(menu.label)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-[13px] font-bold transition-all ${
            isExpanded ? "bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <div className="flex items-center gap-3">
            <i className={`fas fa-${menu.icon} w-5 text-center`}></i>
            {menu.label}
          </div>
          <i
            className={`fas fa-chevron-down text-xs transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
          ></i>
        </button>
        {isExpanded && <div className="space-y-1">{menu.submenus.map(renderSubMenu)}</div>}
      </div>
    );
  };

  return (
    <div className="h-full bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col p-6 overflow-y-auto hide-scrollbar transition-colors">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-8 h-8 flex items-center justify-center">
          <img
            src="/midnightsun_logo.png"
            alt="Logo"
            className="w-full h-full object-contain"
          />
        </div>
        <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
          MHR
        </span>
      </div>

      <nav className="flex-1 space-y-2">
        {/* Default Dashboard Item */}
        <button
          onClick={() => {
            setView(AppView.DASHBOARD);
            setDocType(null);
          }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-bold transition-all ${
            activeView === AppView.DASHBOARD
              ? "bg-blue-50 dark:bg-slate-700/50 text-blue-600 dark:text-blue-400 shadow-sm"
              : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <i className="fas fa-th-large w-5 text-center"></i>
          Dashboard
        </button>

        {/* Dynamic Navigation */}
        {navigationConfig.map(renderMenu)}

        {/* Static Items (Profile, etc) could go here if not covered by config */}
      </nav>

      <div className="mt-8">
        <div className="bg-slate-900 dark:bg-slate-950 rounded-2xl p-4 text-white">
          <p className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-widest">
            App Version
          </p>
          <p className="text-xs font-black">v2.6.0 Generic</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
