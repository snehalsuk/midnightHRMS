
import React, { useState, useEffect } from 'react';
import { User, Payslip } from '../types';
import { frappeService } from '../services/frappe';

const Payroll: React.FC<{ user: User }> = ({ user }) => {
  const [slips, setSlips] = useState<Payslip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPayroll();
  }, []);

  const fetchPayroll = async () => {
    try {
      setLoading(true);
      const data = await frappeService.getList('Salary Slip', { employee: user.id }, [
        'name', 'posting_date', 'total_working_days', 'gross_pay', 'net_pay', 'status'
      ]);
      setSlips(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Financial Hub</h2>
        <p className="text-slate-500 font-medium">Manage your earnings, deductions, and tax declarations.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-800">Payslip History</h3>
              <button className="text-blue-600 font-bold text-sm">Download All (PDF)</button>
            </div>
            {loading ? (
              <div className="p-20 text-center"><i className="fas fa-circle-notch fa-spin text-blue-500 text-2xl"></i></div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50">
                    <tr>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Cycle</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Gross Pay</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Net Salary</th>
                      <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {slips.map(slip => (
                      <tr key={slip.name} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-8 py-6">
                          <p className="font-bold text-slate-800">{new Date(slip.posting_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                          <p className="text-[10px] font-bold text-slate-400">Ref: {slip.name}</p>
                        </td>
                        <td className="px-8 py-6 font-bold text-slate-600">₹{slip.gross_pay.toLocaleString()}</td>
                        <td className="px-8 py-6 font-black text-blue-600">₹{slip.net_pay.toLocaleString()}</td>
                        <td className="px-8 py-6">
                          <button className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                            <i className="fas fa-download"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                    {slips.length === 0 && (
                      <tr><td colSpan={4} className="p-20 text-center text-slate-400 font-bold">No payslips found for this year.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl shadow-blue-500/10">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Current Package</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
                <span className="text-sm font-bold text-slate-400">Basic Salary</span>
                <span className="font-black">₹45,000</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
                <span className="text-sm font-bold text-slate-400">HRA</span>
                <span className="font-black">₹18,000</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
                <span className="text-sm font-bold text-slate-400">PF Contribution</span>
                <span className="font-black text-rose-400">-₹1,800</span>
              </div>
              <div className="pt-4 border-t border-white/10 mt-6">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase text-blue-400">Take Home</span>
                  <span className="text-2xl font-black text-blue-400">₹61,200</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-emerald-50 rounded-[2rem] p-8 border border-emerald-100">
             <i className="fas fa-shield-alt text-emerald-500 text-3xl mb-4"></i>
             <h4 className="text-emerald-900 font-black mb-2">Tax Savings</h4>
             <p className="text-emerald-700 text-sm font-medium mb-6 leading-relaxed">You have utilized 65% of your 80C limit. Declare more to save tax!</p>
             <button className="w-full py-4 bg-emerald-600 text-white font-black rounded-2xl hover:bg-emerald-700 transition-all">Declare Savings</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payroll;
