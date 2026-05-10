
import React from 'react';
import AgentChat from './AgentChat';

const AdminPanel: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* This is a placeholder for a sidebar if the admin panel grows */}
      <div className="bg-gray-800 text-white w-64 p-5 hidden md:block">
        <h1 className="text-2xl font-bold mb-10">Admin Panel</h1>
        <nav>
          <ul>
            <li className="mb-4">
              <a href="#" className="flex items-center p-2 text-gray-300 bg-gray-700 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                <span className="ml-3">AI Agent Chat</span>
              </a>
            </li>
             {/* Note: A traditional CMS component would be added here */}
            <li className="mb-4">
              <a href="#" className="flex items-center p-2 text-gray-400 hover:bg-gray-700 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
                <span className="ml-3">Content (Soon)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <main className="flex-1 flex flex-col">
        <div className="flex-1 p-4 md:p-6 lg:p-10 overflow-hidden">
          <AgentChat />
        </div>
      </main>
    </div>
  );
};

export default AdminPanel;
