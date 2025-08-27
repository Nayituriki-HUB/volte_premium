
import React from 'react';
import { Page, User } from '../types';

interface HeaderProps {
  user: User | null;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
}

const NavLink: React.FC<{
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium transition-colors duration-200 ${
      active
        ? 'text-white'
        : 'text-brand-gray-200 hover:text-white'
    }`}
  >
    {children}
  </button>
);

export const Header: React.FC<HeaderProps> = ({ user, currentPage, setCurrentPage }) => {
  return (
    <header className="bg-brand-gray-900/80 backdrop-blur-sm sticky top-0 z-40">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div onClick={() => setCurrentPage(Page.Home)} className="cursor-pointer">
            <h1 className="text-2xl font-bold text-white">
              V<span className="text-brand-purple">o</span>rtex
            </h1>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <NavLink active={currentPage === Page.Home} onClick={() => setCurrentPage(Page.Home)}>
              Home
            </NavLink>
            <NavLink active={currentPage === Page.Content} onClick={() => setCurrentPage(Page.Content)}>
              Content
            </NavLink>
            <NavLink active={currentPage === Page.Pricing} onClick={() => setCurrentPage(Page.Pricing)}>
              Pricing
            </NavLink>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-brand-gray-200 hidden sm:block">Welcome, {user?.name}</span>
          <button
            onClick={() => setCurrentPage(Page.Profile)}
            className="w-10 h-10 bg-brand-purple rounded-full flex items-center justify-center text-white font-bold text-lg"
          >
            {user?.name.charAt(0)}
          </button>
        </div>
      </nav>
      <div className="h-px bg-gradient-to-r from-transparent via-brand-purple to-transparent"></div>
    </header>
  );
};
