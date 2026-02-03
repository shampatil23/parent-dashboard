
import React, { useState } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { ShieldAlert } from 'lucide-react';

interface Props {
  onSignupClick: () => void;
  onBackClick: () => void;
}

const Login: React.FC<Props> = ({ onSignupClick, onBackClick }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError('Invalid credentials or access denied.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border-t-8 border-safety-red">
        <div className="p-8">
          <button onClick={onBackClick} className="text-gray-400 hover:text-gray-600 font-bold text-sm mb-4 flex items-center gap-1">
            ← Back to Home
          </button>

          <div className="flex justify-center mb-6">
            <div className="p-3 bg-red-50 rounded-full text-safety-red">
              <ShieldAlert size={40} />
            </div>
          </div>
          <h1 className="text-3xl font-black text-center text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-center text-gray-500 mb-8 font-medium">Log in to your Safety Dashboard</p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Parent Email</label>
              <input
                type="email"
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all bg-gray-50 focus:bg-white"
                placeholder="parent@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
              <input
                type="password"
                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all bg-gray-50 focus:bg-white"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error && <p className="text-red-600 text-sm font-bold bg-red-50 p-2 rounded-lg border border-red-100">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-safety-red text-white font-bold py-4 px-4 rounded-xl hover:bg-red-800 transition-colors disabled:opacity-50 shadow-lg hover:shadow-red-200"
            >
              {loading ? 'Verifying...' : 'Access Dashboard'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm font-medium">New to BalMitra?</p>
            <button
              onClick={onSignupClick}
              className="text-safety-red font-bold hover:underline mt-1"
            >
              Create an account
            </button>
          </div>
        </div>
      </div>
      <p className="mt-8 text-gray-400 text-xs font-bold uppercase tracking-widest">Official Security Protocol v2.5</p>
    </div>
  );
};

export default Login;
