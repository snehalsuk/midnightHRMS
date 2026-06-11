
import React from 'react';
import { User } from '../types';

const Documents: React.FC<{ user: User }> = ({ user }) => {
  const docs = [
    { title: 'Offer Letter', date: 'Jan 15, 2024', size: '2.4 MB' },
    { title: 'Appointment Letter', date: 'Jan 16, 2024', size: '1.1 MB' },
    { title: 'NDA Agreement', date: 'Jan 16, 2024', size: '4.8 MB' },
    { title: 'Form 16 - FY23', date: 'Feb 10, 2024', size: '1.2 MB' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Digital Vault</h2>
          <p className="text-slate-500 font-medium">Securely access and download your professional documents.</p>
        </div>
        <button className="px-8 py-4 bg-slate-900 text-white font-black rounded-3xl shadow-2xl active:scale-95 transition-all flex items-center gap-3">
          <i className="fas fa-upload"></i>
          Upload Documents
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {docs.map((doc, i) => (
          <div key={i} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm group hover:shadow-xl hover:border-blue-100 transition-all cursor-pointer">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 text-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
              <i className="fas fa-file-pdf"></i>
            </div>
            <h4 className="font-black text-slate-800 mb-2 truncate">{doc.title}</h4>
            <div className="flex justify-between items-center mt-6">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{doc.date}</span>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{doc.size}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-50 p-10 rounded-[3rem] border-2 border-dashed border-slate-200 text-center space-y-4">
        <i className="fas fa-shield-halved text-4xl text-slate-300"></i>
        <h3 className="text-lg font-black text-slate-800">Need a specialized document?</h3>
        <p className="text-slate-500 text-sm max-w-md mx-auto">Request customized experience letters, address proof certifications, or Bonafide certificates directly from HR.</p>
        <button className="px-6 py-3 bg-white text-slate-900 font-black rounded-2xl border border-slate-200 shadow-sm hover:bg-slate-50 transition-all mt-4">
          Request Document
        </button>
      </div>
    </div>
  );
};

export default Documents;
