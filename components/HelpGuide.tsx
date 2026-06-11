
import React from 'react';

const HelpGuide: React.FC = () => {
  return (
    <div className="space-y-8 animate-fade-in">
      <header className="mb-8">
        <h2 className="text-3xl font-black text-slate-900">User Guide & Help</h2>
        <p className="text-slate-500 mt-2">Everything you need to know about navigating MHR.</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GuideCard 
          icon="rocket" 
          title="Getting Started" 
          description="MHR is designed to be your central hub for all HR-related tasks. From clocking in to managing your benefits, we've got you covered."
          tips={["Update your profile photo", "Check the company policy", "Verify your department"]}
        />
        <GuideCard 
          icon="clock" 
          title="Attendance Tracking" 
          description="Use the 'Quick Punch' feature on your dashboard to log your arrival and departure times accurately."
          tips={["Punch in before 9 AM", "Review your weekly logs", "Export monthly reports"]}
        />
        <GuideCard 
          icon="calendar-day" 
          title="Leave Requests" 
          description="Planning a vacation? Submit a leave request directly from the Leaves tab and track its approval status in real-time."
          tips={["Check your balance first", "Provide clear reasons", "Notify your manager"]}
        />
        <GuideCard 
          icon="shield-alt" 
          title="Privacy & Security" 
          description="We take your data security seriously. All your personal and financial documents are encrypted and accessible only to you and HR."
          tips={["Enable 2FA for safety", "Don't share passwords", "Sign out on shared devices"]}
        />
      </section>

      <div className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-blue-200">
        <div className="relative z-10">
          <h3 className="text-2xl font-bold mb-4">Need further assistance?</h3>
          <p className="text-blue-100 mb-6 max-w-xl">If you have specific questions or technical issues, our support team is available 24/7 to help you out.</p>
          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-3 bg-white text-blue-600 font-bold rounded-xl shadow-lg hover:bg-slate-50 transition-all">
              Contact Support
            </button>
            <button className="px-6 py-3 bg-blue-500 text-white font-bold rounded-xl border border-blue-400 hover:bg-blue-400 transition-all">
              Search Documentation
            </button>
          </div>
        </div>
        <i className="fas fa-question absolute -bottom-10 -right-10 text-[180px] text-white/10 rotate-12"></i>
      </div>

      <section className="bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
        <h3 className="text-xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
        <div className="space-y-6">
          <FaqItem 
            question="How do I change my profile information?" 
            answer="Go to the Profile tab and click the 'Edit Profile' button. Note that some fields like Department or ID can only be changed by HR." 
          />
          <FaqItem 
            question="Can I cancel a leave request after submitting it?" 
            answer="Yes, as long as it hasn't been approved yet. Simply go to the Leaves history and click 'Cancel' on the pending request." 
          />
          <FaqItem 
            question="What happens if I forget to punch out?" 
            answer="The system will automatically log a flag. You should contact your supervisor to manually adjust your time for that day." 
          />
        </div>
      </section>
    </div>
  );
};

const GuideCard = ({ icon, title, description, tips }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 text-xl group-hover:scale-110 transition-transform">
      <i className={`fas fa-${icon}`}></i>
    </div>
    <h4 className="text-lg font-bold text-slate-900 mb-3">{title}</h4>
    <p className="text-slate-500 text-sm leading-relaxed mb-6">{description}</p>
    <div className="space-y-2">
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pro Tips</p>
      <ul className="space-y-2">
        {tips.map((tip: string, i: number) => (
          <li key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            <i className="fas fa-check-circle text-emerald-500 text-[10px]"></i>
            {tip}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const FaqItem = ({ question, answer }: any) => (
  <div>
    <h5 className="font-bold text-slate-800 mb-2">{question}</h5>
    <p className="text-sm text-slate-500 leading-relaxed">{answer}</p>
  </div>
);

export default HelpGuide;
