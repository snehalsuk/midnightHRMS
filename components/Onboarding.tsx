
import React, { useState } from 'react';
import { OnboardingSlide } from '../types';

interface OnboardingProps {
  onComplete: () => void;
}

const slides: OnboardingSlide[] = [
  {
    id: 1,
    title: "Welcome to MHR",
    description: "Your comprehensive portal for human resource management. Connect with your team, track performance, and manage your work-life balance effortlessly.",
    imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
  },
  {
    id: 2,
    title: "Streamlined Tasks",
    description: "Assign responsibilities, monitor progress in real-time, and ensure deadlines are met with our integrated task management ecosystem.",
    imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=2000"
  }
];

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-slate-900 animate-fade-in">
      {/* Background Layer */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
            index === currentSlide ? 'opacity-40 scale-100' : 'opacity-0 scale-110'
          }`}
          style={{
            backgroundImage: `url(${slide.imageUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        </div>
      ))}

      {/* Content Layer */}
      <div className="absolute inset-0 flex flex-col justify-end p-10 md:p-24 text-white z-10">
        <div className="max-w-3xl">
          <div className="mb-6">
             <span className="bg-blue-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20">
               Step {currentSlide + 1} of 2
             </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-6 transition-all duration-500 animate-fade-in-up leading-tight tracking-tighter">
            {slides[currentSlide].title}
          </h2>
          <p className="text-lg md:text-2xl text-slate-300 mb-16 max-w-xl leading-relaxed font-medium">
            {slides[currentSlide].description}
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-8">
            <div className="flex space-x-3">
              {slides.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index === currentSlide ? 'w-12 bg-blue-500' : 'w-2 bg-slate-700'
                  }`}
                />
              ))}
            </div>

            <div className="flex-1 w-full sm:w-auto">
              {currentSlide === slides.length - 1 ? (
                <button
                  onClick={onComplete}
                  className="w-full sm:w-auto px-16 py-6 bg-blue-600 hover:bg-blue-700 text-white font-black text-lg rounded-[2rem] shadow-2xl shadow-blue-500/30 transition-all transform active:scale-95 flex items-center justify-center gap-3"
                >
                  Get Started <i className="fas fa-check-circle text-xl"></i>
                </button>
              ) : (
                <button
                  onClick={nextSlide}
                  className="w-full sm:w-auto px-16 py-6 bg-white text-slate-950 font-black text-lg rounded-[2rem] shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
                >
                  Continue <i className="fas fa-arrow-right text-xl"></i>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Brand Mark */}
      <div className="absolute top-12 left-12 flex items-center gap-4 z-20">
        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/20">
          <i className="fas fa-rocket text-white text-xl"></i>
        </div>
        <span className="text-2xl font-black text-white tracking-tighter">MHR</span>
      </div>
    </div>
  );
};

export default Onboarding;
