
import React, { useState } from 'react';
import PublicWebsite from './pages/public/PublicWebsite';
import AdminPanel from './pages/admin/AdminPanel';

type ViewMode = 'PUBLIC' | 'ADMIN';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('PUBLIC');

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => setViewMode(viewMode === 'PUBLIC' ? 'ADMIN' : 'PUBLIC')}
          className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
        >
          {viewMode === 'PUBLIC' ? 'Go to Admin Panel' : 'View Public Site'}
        </button>
      </div>
      
      {viewMode === 'PUBLIC' ? <PublicWebsite /> : <AdminPanel />}
    </div>
  );
};

export default App;
