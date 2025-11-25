import { useNavigate } from 'react-router-dom';
import { FileText, Sparkles, Clock, Target } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Landing() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-slate-600 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800">GetHired</span>
          </div>
          <button
            onClick={() => navigate('/login')}
            className="text-slate-600 hover:text-slate-800 font-medium transition"
          >
            {user ? 'Dashboard' : 'Sign In'}
          </button>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-slate-100 text-slate-700 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Career Tools</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
            Stop Writing
            <br />
            <span className="bg-gradient-to-r from-slate-600 to-slate-800 bg-clip-text text-transparent">
              Cover Letters
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Let AI craft the perfect cover letter that connects your experience to any job
            description in seconds.
          </p>

          <button
            onClick={handleGetStarted}
            className="bg-slate-600 hover:bg-slate-700 text-white text-lg font-semibold px-8 py-4 rounded-xl transition transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Get Started
          </button>

          <p className="mt-4 text-slate-500 text-sm">No credit card required</p>
        </div>

        <div className="mt-32 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
            <div className="bg-slate-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-slate-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">Save Hours</h3>
            <p className="text-slate-600">
              Generate tailored cover letters in seconds, not hours. Apply to more jobs faster.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
            <div className="bg-slate-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-slate-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">Perfect Match</h3>
            <p className="text-slate-600">
              AI analyzes your resume and the job description to highlight your best fit.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
            <div className="bg-slate-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-slate-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-800 mb-2">Professional Quality</h3>
            <p className="text-slate-600">
              Get expertly written content that showcases your qualifications professionally.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="bg-slate-600 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-slate-800">GetHired</span>
            </div>
            <p className="text-slate-500 text-sm">© 2025 GetHired. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
