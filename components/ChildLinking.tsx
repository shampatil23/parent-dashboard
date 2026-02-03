
import React, { useState } from 'react';
import { db } from '../firebase';
import { ref, get, query, orderByChild, equalTo, limitToFirst } from 'firebase/database';

interface Props {
  onLinkSuccess: (childId: string) => void;
  onLogout: () => void;
}

const ChildLinking: React.FC<Props> = ({ onLinkSuccess, onLogout }) => {
  const [uniqueId, setUniqueId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const usersRef = ref(db, 'users');
      let childId: string | null = null;

      try {
        // Attempt optimized query first
        const childQuery = query(usersRef, orderByChild('uniqueId'), equalTo(uniqueId), limitToFirst(1));
        const snapshot = await get(childQuery);

        if (snapshot.exists()) {
          const data = snapshot.val();
          childId = Object.keys(data)[0];
        }
      } catch (queryErr: any) {
        // Fallback: If index is missing, fetch all users and filter client-side
        // This is inefficient for large DBs but fixes the immediate "Index not defined" blocker
        if (queryErr.message && queryErr.message.includes("Index not defined")) {
          console.warn("Firebase Index missing. Falling back to client-side filtering.");
          const snapshot = await get(usersRef);

          if (snapshot.exists()) {
            const data = snapshot.val();
            const foundEntry = Object.entries(data).find(([_, user]: any) =>
              user?.uniqueId === uniqueId
            );

            if (foundEntry) {
              childId = foundEntry[0];
            }
          }
        } else {
          throw queryErr; // Rethrow other errors
        }
      }

      if (childId) {
        onLinkSuccess(childId);
      } else {
        setError('Unique ID not found. Please check and try again.');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Database verification failed.';
      setError(errorMessage);
      console.error('Child linking error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 border-2 border-dashed border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Link Your Child</h2>
        <p className="text-gray-500 mb-8">Enter the Unique ID provided in the BalMitra Child App to synchronize the safety dashboard.</p>

        <form onSubmit={handleVerify} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Child Unique ID</label>
            <input
              type="text"
              className="w-full p-4 border border-gray-300 rounded-xl bg-gray-50 focus:bg-white text-xl font-mono text-center tracking-widest focus:ring-2 focus:ring-red-500 outline-none uppercase"
              placeholder="BM-XXXX-XXXX"
              value={uniqueId}
              onChange={(e) => setUniqueId(e.target.value.toUpperCase())}
              required
            />
          </div>
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r">
              <p className="text-red-700 text-sm font-medium">Verification Failed</p>
              <p className="text-red-600 text-xs mt-1 break-words">{error}</p>
              {error.includes("indexOn") && (
                <div className="mt-3 p-2 bg-red-100 border border-red-200 rounded text-xs text-red-800">
                  <p className="font-bold">⚠️ Action Required in Firebase Console:</p>
                  <p>Go to Database &gt; Rules and add this index:</p>
                  <pre className="bg-white p-1 mt-1 border border-red-200 rounded font-mono overflow-auto">
                    {`"users": {
  ".indexOn": ["uniqueId"]
}`}
                  </pre>
                </div>
              )}
            </div>
          )}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={onLogout}
              className="flex-1 bg-gray-100 text-gray-600 font-bold py-4 px-4 rounded-xl hover:bg-gray-200 transition-all"
            >
              Sign Out
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-[2] bg-safety-red text-white font-bold py-4 px-4 rounded-xl hover:bg-red-800 shadow-lg transition-all disabled:opacity-50"
            >
              {loading ? 'Verifying ID...' : 'Verify & Synchronize'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChildLinking;
