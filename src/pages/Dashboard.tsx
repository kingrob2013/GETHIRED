import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, LogOut, Sparkles, Copy, Check } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { generateCoverLetter } from '../services/openai';
import { checkUserSubscription, openCheckout } from '../services/subscription';

export default function Dashboard() {
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const { signOut, user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleGenerate = async () => {
    if (!resume.trim() || !jobDescription.trim()) {
      setError('Please fill in both fields');
      return;
    }

    if (!user) {
      setError('User not authenticated');
      return;
    }

    const hasSubscription = await checkUserSubscription(user.id);

    if (!hasSubscription) {
      openCheckout();
      return;
    }

    setError('');
    setLoading(true);
    setCoverLetter('');

    try {
      const result = await generateCoverLetter(resume, jobDescription);
      setCoverLetter(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate cover letter');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(coverLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-slate-600 p-2 rounded-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800">GetHired</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-slate-600">{user?.email}</span>
            <button
              onClick={handleSignOut}
              className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Cover Letter Generator</h1>
          <p className="text-slate-600">
            Paste your resume and job description below to generate a tailored cover letter
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <label className="block text-lg font-semibold text-slate-800 mb-3">
              Your Resume
            </label>
            <textarea
              value={resume}
              onChange={(e) => setResume(e.target.value)}
              placeholder="Paste your resume text here..."
              className="w-full h-64 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-600 focus:border-transparent outline-none transition resize-none"
            />
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <label className="block text-lg font-semibold text-slate-800 mb-3">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              className="w-full h-64 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-600 focus:border-transparent outline-none transition resize-none"
            />
          </div>
        </div>

        <div className="flex justify-center mb-8">
          <button
            onClick={handleGenerate}
            disabled={loading || !resume.trim() || !jobDescription.trim()}
            className="flex items-center space-x-2 bg-slate-600 hover:bg-slate-700 text-white text-lg font-semibold px-8 py-4 rounded-xl transition transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            <Sparkles className="w-5 h-5" />
            <span>{loading ? 'Generating...' : 'Generate Cover Letter'}</span>
          </button>
        </div>

        {coverLetter && (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-slate-800">Your Cover Letter</h2>
              <button
                onClick={handleCopy}
                className="flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span className="text-sm font-medium">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span className="text-sm font-medium">Copy</span>
                  </>
                )}
              </button>
            </div>
            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-slate-700 leading-relaxed">
                {coverLetter}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
