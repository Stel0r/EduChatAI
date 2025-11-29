import React from 'react';
import type { Subject } from '../types';

interface SidebarProps {
  subjects: Subject[];
  selectedSubject: Subject;
  onSelect: (subject: Subject) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ subjects, selectedSubject, onSelect }) => {
  return (
    <aside className="w-64 bg-gray-800 p-4 flex flex-col h-screen border-r border-gray-700">
      <header className="mb-8">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">EduChat AI</h1>
      </header>
      <nav className="flex-1">
        <ul className="space-y-2">
          {subjects.map((subject) => (
            <li key={subject.name}>
              <button
                onClick={() => onSelect(subject)}
                className={`w-full text-left flex items-center p-3 rounded-lg transition-colors duration-200 ${
                  selectedSubject.name === subject.name
                    ? 'bg-blue-600 text-white font-semibold shadow-lg'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                <subject.icon className="w-6 h-6 mr-3 flex-shrink-0" />
                <span className="truncate">{subject.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;