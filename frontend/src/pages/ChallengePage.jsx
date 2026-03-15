import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getChallenge, submitCode } from '../services/api';
import ChallengePanel from '../components/Challenge/ChallengePanel';
import CodeEditor from '../components/Challenge/CodeEditor';
import FeedbackCard from '../components/Feedback/FeedbackCard';

export default function ChallengePage() {
  const { day } = useParams();
  const navigate = useNavigate();

  const [challenge, setChallenge] = useState(null);
  const planLanguage = localStorage.getItem('plan_language') || 'python';
  const defaultComment = {
    python: '# Write your solution here\n',
    javascript: '// Write your solution here\n',
    typescript: '// Write your solution here\n',
    csharp: '// Write your solution here\n',
    java: '// Write your solution here\n',
    cpp: '// Write your solution here\n',
    c: '// Write your solution here\n',
    go: '// Write your solution here\n',
    rust: '// Write your solution here\n',
    sql: '-- Write your solution here\n',
  };
  const [code, setCode] = useState(defaultComment[planLanguage] || '// Write your solution here\n');
  const [feedback, setFeedback] = useState(null);
  const [referenceSolution, setReferenceSolution] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getChallenge(day)
      .then((res) => setChallenge(res.data))
      .catch(() => setError('Failed to load challenge.'))
      .finally(() => setLoading(false));
  }, [day]);

  const handleSubmit = async () => {
    setSubmitting(true);
    setFeedback(null);
    setReferenceSolution('');
    try {
      const userId = localStorage.getItem('user_id');
      const res = await submitCode({
        challenge_id: challenge.id,
        user_id: userId,
        code,
        language: planLanguage,
      });
      setFeedback(res.data);
      setReferenceSolution(res.data.reference_solution || '');
    } catch {
      setFeedback({ score: 0, comment: 'Submission failed. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !challenge) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-red-400">
        {error || 'Challenge not found.'}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col text-white">
      {/* Header */}
      <header className="border-b border-gray-800 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button onClick={() => navigate('/')} className="text-xl font-bold tracking-tight hover:opacity-80 transition-opacity">
            <span className="text-white">re</span><span className="text-purple-400">code</span>
          </button>
          <button
            onClick={() => navigate('/calendar')}
            className="text-gray-400 hover:text-white text-sm transition-colors"
          >
            ← Back to Calendar
          </button>
        </div>
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          {submitting ? 'Submitting…' : 'Submit'}
        </button>
      </header>

      {/* Two-panel layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left — challenge description + feedback */}
        <div className="w-2/5 border-r border-gray-800 overflow-y-auto flex flex-col">
          <ChallengePanel challenge={challenge} />
          {feedback && (
            <div className="px-6 pb-6">
              <FeedbackCard feedback={feedback} />
            </div>
          )}
          {referenceSolution && (
            <div className="px-6 pb-6">
              <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 mt-2">
                <h3 className="text-white font-semibold mb-3">Reference Solution</h3>
                <pre className="text-sm text-green-300 bg-gray-900 rounded-lg p-4 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                  {referenceSolution}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Right — code editor */}
        <div className="flex-1 flex flex-col bg-gray-900">
          <CodeEditor title="Your Code" value={code} onChange={setCode} planLanguage={planLanguage} />
        </div>
      </div>
    </div>
  );
}
