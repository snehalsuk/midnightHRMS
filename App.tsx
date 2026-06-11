import React, { useState, useEffect } from "react";
import { AppView, User } from "./types";
import Login from "./components/Login";
import Onboarding from "./components/Onboarding";
import Dashboard from "./components/Dashboard";
import Leaves from "./components/Leaves";
import Attendance from "./components/Attendance";
import Profile from "./components/Profile";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import HelpGuide from "./components/HelpGuide";
import Tasks from "./components/Tasks";
import AiAssistant from "./components/AiAssistant";
import Payroll from "./components/Payroll";
import Performance from "./components/Performance";
import Recruitment from "./components/Recruitment";
import ExitManagement from "./components/ExitManagement";
import Documents from "./components/Documents";
import PWAInstallPrompt from "./components/PWAInstallPrompt";
import DocTypeView from "./src/components/Generic/DocTypeView";
import GlobalSearch from "./src/components/GlobalSearch";
import {
  useFrappeAuth,
  useFrappeGetDoc,
  useFrappeGetDocList,
} from "frappe-react-sdk";

const App: React.FC = () => {
  const { currentUser, logout, isLoading: authLoading } = useFrappeAuth();

  // Fetch User details
  const { data: userDoc } = useFrappeGetDoc(
    "User",
    currentUser === "Guest" ? null : currentUser,
  );

  // Fetch Employee details linked to the user
  const { data: employeeList } = useFrappeGetDocList(
    "Employee",
    {
      fields: ["*"],
      filters: [["user_id", "=", currentUser]],
      limit: 1,
    },
    currentUser === "Guest" || !currentUser ? null : undefined,
  );

  const [view, setView] = useState<AppView>(AppView.LOGIN);
  const [currentDocType, setCurrentDocType] = useState<string | null>(null);
  const [currentDocName, setCurrentDocName] = useState<string | null>(null);
  const [navKey, setNavKey] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Sync SDK auth state with App state
  useEffect(() => {
    if (currentUser && currentUser !== "Guest" && userDoc) {
      const employeeDoc = employeeList?.[0];

      const userData: User = {
        id: employeeDoc ? employeeDoc.name : userDoc.name,
        name: employeeDoc
          ? employeeDoc.employee_name
          : userDoc.full_name || userDoc.name,
        email: userDoc.email,
        role: employeeDoc
          ? employeeDoc.designation
          : userDoc.user_type || "User",
        avatar:
          userDoc.user_image ||
          `https://ui-avatars.com/api/?name=${userDoc.name}&background=6366f1&color=fff`,
        department: employeeDoc ? employeeDoc.department : "General",
      };

      setUser(userData);

      const hasSeenOnboarding = localStorage.getItem("mhr_onboarding_seen");
      if (!hasSeenOnboarding) {
        setView(AppView.ONBOARDING);
      } else if (view === AppView.LOGIN) {
        setView(AppView.DASHBOARD);
      }
    } else if (currentUser === "Guest" || !currentUser) {
      setUser(null);
      setView(AppView.LOGIN);
    }
  }, [currentUser, userDoc, employeeList]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setView(AppView.DASHBOARD);
  };

  const finishOnboarding = () => {
    localStorage.setItem("mhr_onboarding_seen", "true");
    setView(AppView.DASHBOARD);
  };

  const handleLogout = async () => {
    await logout();
    setUser(null);
    setView(AppView.LOGIN);
  };

  const renderContent = () => {
    switch (view) {
      case AppView.DASHBOARD:
        return <Dashboard user={user!} />;
      case AppView.LEAVES:
        return <Leaves employeeId={user?.id} />;
      case AppView.ATTENDANCE:
        return <Attendance />;
      case AppView.TASKS:
        return <Tasks />;
      case AppView.PAYROLL:
        return <Payroll user={user!} />;
      case AppView.PERFORMANCE:
        return <Performance user={user!} />;
      case AppView.RECRUITMENT:
        return <Recruitment />;
      case AppView.EXIT:
        return <ExitManagement user={user!} />;
      case AppView.DOCUMENTS:
        return <Documents user={user!} />;
      case AppView.PROFILE:
        return (
          <Profile user={user!} onLogout={handleLogout} setView={setView} />
        );
      case AppView.HELP:
        return <HelpGuide />;
      case AppView.GENERIC:
        console.log("App: Rendering Generic View", {
          currentDocType,
          currentDocName,
          navKey,
        });
        return currentDocType ? (
          <DocTypeView
            key={`${currentDocType}-${navKey}`}
            doctype={currentDocType}
            docName={currentDocName}
            onClearDocName={() => setCurrentDocName(null)}
          />
        ) : (
          <div>Select a module</div>
        );
      default:
        return <Dashboard user={user!} />;
    }
  };

  if (view === AppView.LOGIN) return <Login onLogin={handleLogin} />;
  if (view === AppView.ONBOARDING)
    return <Onboarding onComplete={finishOnboarding} />;

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden relative font-['Inter'] transition-colors">
      <div className="hidden md:block w-72 flex-shrink-0">
        <Sidebar
          activeView={view}
          setView={setView}
          setDocType={setCurrentDocType}
        />
      </div>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header
          user={user!}
          setView={setView}
          setDocType={setCurrentDocType}
          setDocName={setCurrentDocName}
          onNavigate={() => setNavKey((k) => k + 1)}
          onMenuClick={() => setIsMobileMenuOpen(true)}
          onSearchClick={() => setIsSearchOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 md:p-10 bg-slate-50 dark:bg-slate-900 pb-28 md:pb-10 transition-colors">
          <div className="max-w-7xl mx-auto">{renderContent()}</div>
        </main>

        {/* Mobile Sidebar Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div
              className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity"
              onClick={() => setIsMobileMenuOpen(false)}
            ></div>
            <div className="absolute top-0 bottom-0 left-0 w-72 bg-white dark:bg-slate-800 shadow-2xl transition-transform animate-slide-in-left">
              <div className="h-full overflow-y-auto">
                <Sidebar
                  activeView={view}
                  setView={(v) => {
                    setView(v);
                    setIsMobileMenuOpen(false);
                  }}
                  setDocType={(d) => {
                    setCurrentDocType(d);
                    setIsMobileMenuOpen(false);
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Mobile Search Overlay */}
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 md:hidden bg-white dark:bg-slate-900 animate-in slide-in-from-bottom-5">
            <GlobalSearch
              mobile={true}
              onClose={() => setIsSearchOpen(false)}
              setView={(v) => {
                setView(v);
                setIsSearchOpen(false);
              }}
              setDocType={(d) => {
                setCurrentDocType(d);
                setIsSearchOpen(false);
              }}
              setDocName={(n) => {
                setCurrentDocName(n);
                setIsSearchOpen(false);
              }}
              onNavigate={() => {
                setNavKey((k) => k + 1);
                setIsSearchOpen(false);
              }}
            />
          </div>
        )}

        <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex justify-around py-4 z-40 shadow-[0_-8px_30px_rgb(0,0,0,0.04)] transition-colors">
          <button
            onClick={() => setView(AppView.DASHBOARD)}
            className={`flex flex-col items-center ${view === AppView.DASHBOARD ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500"}`}
          >
            <i className="fas fa-th-large text-xl"></i>
            <span className="text-[9px] mt-1.5 font-black uppercase">Home</span>
          </button>
          <button
            onClick={() => setView(AppView.TASKS)}
            className={`flex flex-col items-center ${view === AppView.TASKS ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500"}`}
          >
            <i className="fas fa-tasks text-xl"></i>
            <span className="text-[9px] mt-1.5 font-black uppercase">
              Tasks
            </span>
          </button>
          <button
            onClick={() => setIsAiOpen(true)}
            className="flex flex-col items-center -mt-8 bg-blue-600 text-white w-14 h-14 rounded-3xl justify-center shadow-xl shadow-blue-500/20 border-4 border-white dark:border-slate-800 transition-colors"
          >
            <i className="fas fa-robot text-xl"></i>
          </button>
          <button
            onClick={() => setView(AppView.PAYROLL)}
            className={`flex flex-col items-center ${view === AppView.PAYROLL ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500"}`}
          >
            <i className="fas fa-money-bill text-xl"></i>
            <span className="text-[9px] mt-1.5 font-black uppercase">
              Salary
            </span>
          </button>
          <button
            onClick={() => setView(AppView.PROFILE)}
            className={`flex flex-col items-center ${view === AppView.PROFILE ? "text-blue-600 dark:text-blue-400" : "text-slate-400 dark:text-slate-500"}`}
          >
            <i className="fas fa-user-circle text-xl"></i>
            <span className="text-[9px] mt-1.5 font-black uppercase">Me</span>
          </button>
        </div>
      </div>

      <button
        onClick={() => setIsAiOpen(true)}
        className="hidden md:flex fixed bottom-10 right-10 w-16 h-16 bg-blue-600 text-white rounded-[1.5rem] items-center justify-center shadow-[0_20px_50px_rgba(37,99,235,0.3)] hover:scale-110 transition-transform z-50 group"
      >
        <i className="fas fa-robot text-2xl group-hover:rotate-12 transition-transform"></i>
      </button>

      <AiAssistant isOpen={isAiOpen} onClose={() => setIsAiOpen(false)} />
      <PWAInstallPrompt />
    </div>
  );
};

export default App;
