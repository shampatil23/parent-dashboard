import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { ref, set } from 'firebase/database';
import { Shield } from 'lucide-react';

interface Props {
    onLoginClick: () => void;
}

const Signup: React.FC<Props> = ({ onLoginClick }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Update auth profile
            await updateProfile(user, { displayName: name });

            // Save to Realtime Database
            await set(ref(db, `users/${user.uid}`), {
                name: name,
                email: email,
                phone: phone,
                role: 'parent',
                timestamp: Date.now()
            });

            // Auth state listener in App.tsx will redirect to dashboard
        } catch (err: any) {
            setError(err.message || 'Failed to create an account.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 font-sans">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border-t-8 border-safety-red">
                <div className="p-8">
                    <div className="flex justify-center mb-6">
                        <div className="p-3 bg-red-50 rounded-full text-safety-red">
                            <Shield size={40} />
                        </div>
                    </div>
                    <h1 className="text-3xl font-black text-center text-gray-900 mb-2">Create Account</h1>
                    <p className="text-center text-gray-500 mb-8 font-medium">Join BalMitra Parental Network</p>

                    <form onSubmit={handleSignup} className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                            <input
                                type="text"
                                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all bg-gray-50 focus:bg-white"
                                placeholder="Parent Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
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
                            <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number</label>
                            <input
                                type="tel"
                                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all bg-gray-50 focus:bg-white"
                                placeholder="+91 9876543210"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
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
                                minLength={6}
                            />
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg font-medium border border-red-100">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-safety-red text-white font-bold py-4 px-4 rounded-xl hover:bg-red-800 transition-all disabled:opacity-50 shadow-lg hover:shadow-red-200 mt-4"
                        >
                            {loading ? 'Creating Account...' : 'Sign Up'}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-gray-500 text-sm font-medium">Already have an account?</p>
                        <button
                            onClick={onLoginClick}
                            className="text-safety-red font-bold hover:underline mt-1"
                        >
                            Log in securely
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
