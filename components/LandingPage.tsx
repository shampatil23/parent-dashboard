import React from 'react';
import { Shield, Activity, Mic, MapPin, ArrowRight } from 'lucide-react';

interface Props {
    onLoginClick: () => void;
    onSignupClick: () => void;
}

const LandingPage: React.FC<Props> = ({ onLoginClick, onSignupClick }) => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Navbar */}
            <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center gap-2">
                            <div className="bg-safety-red text-white p-2 rounded-lg">
                                <Shield size={24} />
                            </div>
                            <span className="text-2xl font-black text-gray-900 tracking-tight">BalMitra</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <button
                                onClick={onLoginClick}
                                className="text-gray-600 font-bold hover:text-safety-red transition-colors"
                            >
                                Log In
                            </button>
                            <button
                                onClick={onSignupClick}
                                className="bg-safety-red text-white px-6 py-2.5 rounded-full font-bold hover:bg-red-700 transition-all shadow-lg hover:shadow-red-200"
                            >
                                Sign Up
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-red-50 border border-red-100">
                        <span className="text-safety-red font-bold text-sm tracking-wide uppercase">Advanced Child Safety System</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-8 leading-tight tracking-tight">
                        Protect What Matters <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-safety-red to-red-600">Most To You.</span>
                    </h1>
                    <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed">
                        A comprehensive parental control dashboard powered by AI.
                        Monitor emotional wellness, track location in real-time, and receive instant SOS alerts.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={onSignupClick}
                            className="w-full sm:w-auto px-8 py-4 bg-safety-red text-white text-lg font-bold rounded-2xl hover:bg-red-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2"
                        >
                            Get Started Now <ArrowRight size={20} />
                        </button>
                        <button
                            onClick={onLoginClick}
                            className="w-full sm:w-auto px-8 py-4 bg-white text-gray-700 text-lg font-bold rounded-2xl border border-gray-200 hover:bg-gray-50 transition-all"
                        >
                            Existing User?
                        </button>
                    </div>
                </div>

                {/* Background Elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                    <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-gray-900 mb-4">Complete Safety Ecosystem</h2>
                        <p className="text-gray-500 text-lg">Everything you need to ensure your child's physical and emotional well-being.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<MapPin className="text-blue-500" size={32} />}
                            title="Real-Time Tracking"
                            description="Live GPS tracking with Danger Zone geofencing. Get instant alerts when your child enters unsafe areas."
                            color="bg-blue-50"
                        />
                        <FeatureCard
                            icon={<Activity className="text-green-500" size={32} />}
                            title="Emotional Wellness"
                            description="AI-driven analysis of your child's emotional state. Detect signs of bullying, anxiety, or distress early."
                            color="bg-green-50"
                        />
                        <FeatureCard
                            icon={<Mic className="text-safety-red" size={32} />}
                            title="Audio Evidence"
                            description="Automatic audio recording during SOS events. Securely stored for evidence and playback."
                            color="bg-red-50"
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12 mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center gap-2 mb-4 md:mb-0">
                            <Shield size={24} className="text-gray-500" />
                            <span className="text-xl font-bold text-gray-500">BalMitra</span>
                        </div>
                        <p className="text-gray-600 font-medium text-sm">© 2026 BalMitra Safety Systems. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const FeatureCard = ({ icon, title, description, color }: any) => (
    <div className="p-8 rounded-3xl bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 transition-all hover:shadow-xl group">
        <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-500 leading-relaxed font-medium">{description}</p>
    </div>
);

export default LandingPage;
