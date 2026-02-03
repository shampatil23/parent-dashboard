
import React, { useState, useEffect } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { ref, onValue, query, orderByChild, equalTo, get } from 'firebase/database';
import Login from './components/Login';
import ChildLinking from './components/ChildLinking';
import Dashboard from './components/Dashboard';
import { UserProfile } from './types';
import LandingPage from './components/LandingPage';
import Signup from './components/Signup';

type ViewState = 'landing' | 'login' | 'signup';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [linkedChildId, setLinkedChildId] = useState<string | null>(null);
  const [childProfile, setChildProfile] = useState<UserProfile | null>(null);
  const [view, setView] = useState<ViewState>('landing');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);

      // Clear linked child if logged out
      if (!u) {
        setLinkedChildId(null);
        setChildProfile(null);
        setView('landing'); // Go to landing page on logout
      } else {
        // Try to recover from localStorage
        const savedChildId = localStorage.getItem(`linkedChild_${u.uid}`);
        if (savedChildId) {
          setLinkedChildId(savedChildId);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (linkedChildId) {
      const childRef = ref(db, `users/${linkedChildId}`);
      const unsubscribe = onValue(childRef, (snapshot) => {
        if (snapshot.exists()) {
          setChildProfile({ id: linkedChildId, ...snapshot.val() });
        }
      });
      return () => unsubscribe();
    }
  }, [linkedChildId]);

  const handleLinkSuccess = (childId: string) => {
    if (user) {
      localStorage.setItem(`linkedChild_${user.uid}`, childId);
      setLinkedChildId(childId);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-safety-red"></div>
      </div>
    );
  }

  if (!user) {
    if (view === 'signup') {
      return <Signup onLoginClick={() => setView('login')} />;
    }
    if (view === 'login') {
      return (
        <Login
          onSignupClick={() => setView('signup')}
          onBackClick={() => setView('landing')}
        />
      );
    }
    return (
      <LandingPage
        onLoginClick={() => setView('login')}
        onSignupClick={() => setView('signup')}
      />
    );
  }

  if (!linkedChildId) {
    return <ChildLinking onLinkSuccess={handleLinkSuccess} onLogout={() => auth.signOut()} />;
  }

  return (
    <Dashboard
      childId={linkedChildId}
      childProfile={childProfile}
      onLogout={() => auth.signOut()}
    />
  );
};

export default App;
