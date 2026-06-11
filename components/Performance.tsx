
import React, { useState } from 'react';
import { User, Goal } from '../types';

const Performance: React.FC<{ user: User }> = ({ user }) => {
  const [goals, setGoals] = useState<Goal[]>([
    { id: '1', title: 'Complete AWS Certification', weightage: 30, progress: 85, status: 'On Track' },
    { id: '2', title: 'Achieve 95% Code Coverage', weightage: 20, progress: 40, status: 'At Risk' },
    { id: '3', title: 'Mentor 2 Junior Devs', weightage: 50, progress: 100, status: 'Completed' }
  ]);

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Performance Review</h2>
          <p className="text-slate-500 font-medium">Q1 2024 Appraisal Cycle</p>
        </div>
        <button className="px-6 py-3 bg-slate-900 text-white font-black rounded-2xl shadow-xl active:scale-95 transition-all">
          Initiate Self Review
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
           <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-black">A+</div>
           <h4 className="font-black text-slate-800">Current Rating</h4>
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Exceptional</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
           <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
             <i className="fas fa-trophy"></i>
           </div>
           <h4 className="font-black text-slate-800">Milestones</h4>
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">12 Completed</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
           <div className="w-20 h-20 bg-amber-50 text-amber-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
             <i className="fas fa-calendar-check"></i>
           </div>
           <h4 className="font-black text-slate-800">Next Review</h4>
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">March 31, 2024</p>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden p-8">
        <h3 className="text-xl font-black text-slate-800 mb-8">My OKRs & Goals</h3>
        <div className="space-y-8">
          {goals.map(goal => (
            <div key={goal.id} className="group">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h4 className="font-black text-slate-800 group-hover:text-blue-600 transition-colors">{goal.title}</h4>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Weightage: {goal.weightage}%</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                  goal.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' : 
                  goal.status === 'At Risk' ? 'bg-rose-100 text-rose-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  {goal.status}
                </span>
              </div>
              <div className="w-full h-3 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${
                    goal.progress === 100 ? 'bg-emerald-500' : goal.progress < 50 ? 'bg-rose-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${goal.progress}%` }}
                ></div>
              </div>
              <p className="text-right text-[10px] font-black text-slate-400 mt-2 uppercase tracking-widest">{goal.progress}% Progress</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Performance;
