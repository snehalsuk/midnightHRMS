
import React, { useState } from 'react';

const Recruitment: React.FC = () => {
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Recruitment & Hiring</h2>
          <p className="text-slate-500 font-medium">Manage open positions and onboard new talent.</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="px-8 py-4 bg-blue-600 text-white font-black rounded-3xl shadow-2xl shadow-blue-500/20 active:scale-95 transition-all flex items-center gap-3"
        >
          <i className="fas fa-user-plus"></i>
          Add New Hire
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Open Positions</p>
          <p className="text-4xl font-black text-slate-900">08</p>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Job Applicants</p>
          <p className="text-4xl font-black text-blue-600">142</p>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Interviews Today</p>
          <p className="text-4xl font-black text-emerald-600">04</p>
        </div>
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm text-center">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Hires This Month</p>
          <p className="text-4xl font-black text-rose-600">12</p>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50">
          <h3 className="text-xl font-black text-slate-800">Onboarding Pipeline</h3>
        </div>
        <div className="p-10 space-y-6">
          <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-3xl group hover:bg-white hover:shadow-xl transition-all cursor-pointer">
             <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-2xl font-black shadow-sm">
               JD
             </div>
             <div className="flex-1">
               <h4 className="text-lg font-black text-slate-800">John Doe</h4>
               <p className="text-sm font-bold text-slate-400">Senior React Engineer • Engineering</p>
             </div>
             <div className="text-right">
                <span className="block text-[10px] font-black uppercase text-slate-400 mb-1">Status</span>
                <span className="bg-blue-600 text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase">Background Check</span>
             </div>
          </div>
          <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-3xl group hover:bg-white hover:shadow-xl transition-all cursor-pointer">
             <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 text-2xl font-black shadow-sm">
               AS
             </div>
             <div className="flex-1">
               <h4 className="text-lg font-black text-slate-800">Alice Smith</h4>
               <p className="text-sm font-bold text-slate-400">HR Generalist • Operations</p>
             </div>
             <div className="text-right">
                <span className="block text-[10px] font-black uppercase text-slate-400 mb-1">Status</span>
                <span className="bg-emerald-500 text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase">Offer Signed</span>
             </div>
          </div>
        </div>
      </div>

      {isAdding && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xl z-[200] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl animate-scale-up overflow-hidden">
            <div className="p-10 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-3xl font-black text-slate-900">New Employee Entry</h3>
              <button onClick={() => setIsAdding(false)} className="w-12 h-12 bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-colors">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="p-10 space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <input placeholder="Full Name" className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 font-bold" />
                <input placeholder="Email Address" className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 font-bold" />
                <select className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 font-bold appearance-none">
                  <option>Select Department</option>
                  <option>Engineering</option>
                  <option>Marketing</option>
                  <option>HR</option>
                </select>
                <input type="date" className="w-full bg-slate-50 p-5 rounded-2xl border border-slate-100 font-bold" />
              </div>
              <button className="w-full py-6 bg-blue-600 text-white font-black text-lg rounded-3xl shadow-2xl active:scale-95 transition-all">
                Create Employee Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Recruitment;
