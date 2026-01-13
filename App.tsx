
import React from 'react';
import { TechPackProvider } from './context/TechPackContext.tsx';
import Header from './components/Header.tsx';
import Sidebar from './components/Sidebar.tsx';
import MainContent from './components/MainContent.tsx';
import { Toaster } from './components/ui/Toaster.tsx';

export default function App() {
  return (
    <TechPackProvider>
      {/* Fix: Wrap the application in the Toaster to provide the toast context to all children */}
      <Toaster>
        <div className="flex h-screen font-sans">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900/50">
              <MainContent />
            </main>
          </div>
        </div>
      </Toaster>
    </TechPackProvider>
  );
}
