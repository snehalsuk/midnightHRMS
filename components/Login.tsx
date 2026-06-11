import React, { useState, useEffect } from "react";
import { User } from "../types";
import { useFrappeAuth } from "frappe-react-sdk";
import { frappeService } from "../services/frappe";

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const { currentUser, isLoading: authLoading } = useFrappeAuth();
  const [email, setEmail] = useState("midsnehal@gmail.com");
  const [password, setPassword] = useState("mid@1234");
  const [loading, setLoading] = useState(false);
  const [errorType, setErrorType] = useState<
    "NONE" | "CORS" | "AUTH" | "NETWORK" | "SERVER"
  >("NONE");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // If the SDK detects a user (e.g. after reload or if cookie exists), let App handle it.
    if (currentUser) {
       // Optional: Could show a "Redirecting..." message here
    }
  }, [currentUser]);

  const handleDemoMode = () => {
    onLogin({
      id: "EMP/001",
      name: "Snehal (Demo)",
      email: "midsnehal@gmail.com",
      role: "Project Manager",
      avatar: `https://ui-avatars.com/api/?name=Snehal&background=6366f1&color=fff`,
      department: "Technology",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorType("NONE");
    setErrorMessage("");

    try {
      // Use frappeService.login (Form Data) instead of SDK login (JSON)
      // This ensures compatibility with Frappe instances that reject JSON logins
      await frappeService.login(email, password);
      
      // Login successful! 
      // We need to reload the page so the FrappeProvider/SDK picks up the new session cookie.
      // The SDK initializes auth state on mount.
      window.location.reload();
      
    } catch (err: any) {
      console.error("Login exception:", err);
      setLoading(false);
      const msg = err.message || "Login failed";
      
      if (msg === "CORS_ERROR") {
         setErrorType("CORS");
      } else if (msg.includes("Invalid") || msg.includes("password") || msg.includes("401")) {
        setErrorType("AUTH");
        setErrorMessage("Invalid username or password");
      } else if (msg.includes("Network") || msg.includes("fetch")) {
        setErrorType("NETWORK");
        setErrorMessage("Unable to reach the server. Please check your internet connection.");
      } else {
        setErrorType("SERVER");
        setErrorMessage(msg);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4 transition-colors duration-200">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-800 p-10 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-700 transition-colors duration-200">
        <div className="text-center">
          <div className="mx-auto h-20 w-20 flex items-center justify-center">
            <img src="/midnightsun_logo.png" alt="MHR Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="mt-4 text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            MHR
          </h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
            Instance:{" "}
            <span className="text-blue-600 dark:text-blue-400 font-bold">midnightsun.in</span>
          </p>
        </div>

        {/* Error UI Blocks */}
        {errorType === "CORS" && (
          <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl space-y-3 animate-fade-in">
            <div className="flex items-center gap-2 text-amber-700 font-bold text-sm">
              <i className="fas fa-shield-alt"></i>
              <span>Connection Restricted (CORS)</span>
            </div>
            <p className="text-[11px] text-amber-600 leading-relaxed">
              Your browser is blocking the request to the Frappe server for
              security reasons.
              <br />
              <br />
              <strong>Developer Fix:</strong> Update{" "}
              <code>site_config.json</code> with <code>"allow_cors": "*"</code>.
            </p>
            <button
              onClick={handleDemoMode}
              className="w-full py-2.5 bg-amber-600 text-white text-xs font-black rounded-xl hover:bg-amber-700 transition-all uppercase tracking-wider"
            >
              Continue with Demo Data
            </button>
          </div>
        )}

        {errorType === "AUTH" && (
          <div className="bg-red-50 border border-red-100 text-red-600 p-4 rounded-xl text-xs font-bold flex items-center gap-3 animate-fade-in">
            <i className="fas fa-exclamation-circle text-sm"></i>
            <span>
              {errorMessage ||
                "Invalid credentials. Please check your email and password."}
            </span>
          </div>
        )}

        {errorType === "NETWORK" && (
          <div className="bg-slate-100 border border-slate-200 p-5 rounded-2xl space-y-3 animate-fade-in">
            <div className="flex items-center gap-2 text-slate-700 font-bold text-sm">
              <i className="fas fa-wifi"></i>
              <span>Network Connectivity Issue</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {errorMessage}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="w-full py-2.5 bg-slate-700 text-white text-xs font-black rounded-xl hover:bg-slate-800 transition-all uppercase tracking-wider"
            >
              Retry Connection
            </button>
          </div>
        )}

        {errorType === "SERVER" && (
          <div className="bg-red-50 border border-red-200 p-5 rounded-2xl space-y-3 animate-fade-in">
            <div className="flex items-center gap-2 text-red-700 font-bold text-sm">
              <i className="fas fa-server"></i>
              <span>Server Error</span>
            </div>
            <p className="text-[11px] text-red-600 leading-relaxed">
              {errorMessage}
            </p>
            <p className="text-[10px] text-red-400">
              The Frappe instance at midnightsun.in might be undergoing
              maintenance.
            </p>
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">
                Email Address
              </label>
              <div className="relative">
                <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input
                  type="email"
                  required
                  className="appearance-none block w-full px-12 py-4 border border-slate-200 placeholder-slate-300 text-slate-900 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                  placeholder="midsnehal@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">
                Password
              </label>
              <div className="relative">
                <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input
                  type="password"
                  required
                  className="appearance-none block w-full px-12 py-4 border border-slate-200 placeholder-slate-300 text-slate-900 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-black rounded-2xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all disabled:opacity-70 shadow-lg shadow-blue-200"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <i className="fas fa-circle-notch fa-spin"></i>
                Authenticating...
              </span>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <div className="text-center pt-2">
          <button
            onClick={handleDemoMode}
            className="text-[10px] font-bold text-slate-400 hover:text-blue-600 uppercase tracking-widest transition-colors"
          >
            Skip to Demo Environment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
