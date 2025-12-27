
import React from 'react';
import { ADMIN_NAME } from './constants';

interface LayoutProps {
  children: React.ReactNode;
  currentUser: string | null;
  currentView: 'all' | 'hallOfFame' | 'myWorks';
  onLogin: () => void;
  onLogout: () => void;
  onSetView: (view: 'all' | 'hallOfFame' | 'myWorks') => void;
  onCopyLink: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentUser, currentView, onLogin, onLogout, onSetView, onCopyLink }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-indigo-600 text-white p-4 sticky top-0 z-50 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-black cursor-pointer" onClick={() => onSetView('all')}>PIXEL PALS</h1>
          <nav className="flex space-x-2">
            <button onClick={() => onSetView('all')} className={`px-3 py-1.5 rounded-lg font-bold ${currentView === 'all' ? 'bg-white text-indigo-600' : ''}`}>전체</button>
            <button onClick={() => onSetView('hallOfFame')} className={`px-3 py-1.5 rounded-lg font-bold ${currentView === 'hallOfFame' ? 'bg-white text-indigo-600' : ''}`}>랭킹</button>
            {currentUser ? (
              <button onClick={onLogout} className="bg-indigo-800 px-3 py-1.5 rounded-lg text-xs">나가기</button>
            ) : (
              <button onClick={onLogin} className="bg-yellow-400 text-indigo-900 px-4 py-1.5 rounded-lg font-bold">로그인</button>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-grow container mx-auto p-4 py-10">{children}</main>
      <footer className="p-10 text-center text-slate-400 text-sm italic">친구들과 함께하는 픽셀 광장</footer>
    </div>
  );
};
