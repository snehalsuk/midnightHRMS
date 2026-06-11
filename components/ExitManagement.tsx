
import React, { useState } from 'react';
import { User } from '../types';

const ExitManagement: React.FC<{ user: User }> = ({ user }) => {
  const [isResigning, setIsResigning] = useState(false);

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Separation Portal</h2>
          <p className="text-slate-500 font-medium">Manage resignation, asset handover, and final settlements.</p>
        </div>
        {!isResigning && (
          <button 
            onClick={() => setIsResigning(true)}
            className="px-6 py-3 bg-rose-50 text-rose-600 font-black rounded-2xl border border-rose-100 hover:bg-rose-100 transition-all active:scale-95"
          >
            Initiate Resignation
          </button>
        )}
      </header>

      {isResigning ? (
        <div className="bg-white rounded-[2rem] border border-rose-200 shadow-xl p-10 max-w-2xl mx-auto space-y-8 animate-scale-up">
          <div className="flex items-center gap-4 text-rose-600 mb-6">
            <i className="fas fa-exclamation-triangle text-3xl"></i>
            <h3 className="text-2xl font-black">Resignation Workflow</h3>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Expected Last Working Day</label>
              <input type="date" className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 font-bold" />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Reason for Departure</label>
              <textarea rows={4} className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 font-medium resize-none" placeholder="Please provide details for HR records..."></textarea>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setIsResigning(false)} className="flex-1 py-5 bg-slate-100 text-slate-600 font-black rounded-3xl hover:bg-slate-200 transition-all">Cancel</button>
              <button className="flex-1 py-5 bg-rose-600 text-white font-black rounded-3xl shadow-xl shadow-rose-500/20 hover:bg-rose-700 transition-all">Submit Resignation</button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-4xl">
                <i className="fas fa-info-circle"></i>
              </div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Separation Policy</h3>
              <p className="text-slate-500 text-sm leading-relaxed">Please note that our standard notice period is 60 days. Early releases are subject to manager approval and buyout policies.</p>
              <button className="text-blue-600 font-bold text-sm uppercase tracking-widest hover:underline">Read Full Policy</button>
           </div>
           
           <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-10">Exit Status</h3>
                <div className="flex items-center gap-6 mb-12 opacity-50">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <i className="fas fa-check text-slate-400"></i>
                  </div>
                  <p className="font-bold text-slate-400">Resignation Submitted</p>
                </div>
                <div className="flex items-center gap-6 mb-12 opacity-50">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <i className="fas fa-box text-slate-400"></i>
                  </div>
                  <p className="font-bold text-slate-400">Asset Handover</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                    <i className="fas fa-briefcase text-white"></i>
                  </div>
                  <p className="font-bold text-white">Current Status: Active</p>
                </div>
              </div>
              <i className="fas fa-door-open absolute -bottom-10 -right-10 text-[200px] text-white/5 -rotate-12"></i>
           </div>
        </div>
      )}
    </div>
  );
};

export default ExitManagement;
