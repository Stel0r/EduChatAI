import React, { useState, useCallback } from 'react';
import type { Subject } from './types';
import { SUBJECTS, GENERAL_SUBJECT } from './constants';
import Sidebar from './components/Sidebar';
import TextChat from './components/TextChat';

const App: React.FC = () => {
  const [chatMode, setChatMode] = useState<'text' | 'voice'>('text');
  const [selectedSubject, setSelectedSubject] = useState<Subject>(GENERAL_SUBJECT);

  const allSubjects = [GENERAL_SUBJECT, ...SUBJECTS];

  const handleSubjectSelect = useCallback((subject: Subject) => {
    setSelectedSubject(subject);
  }, []);

  const switchMode = useCallback((newMode: 'text' | 'voice') => {
    setChatMode(newMode);
  }, []);

  const renderChatComponent = () => {
    return <TextChat subject={selectedSubject} onSwitchMode={() => switchMode('voice')} />;
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex font-sans">
      <Sidebar 
        subjects={allSubjects}
        selectedSubject={selectedSubject}
        onSelect={handleSubjectSelect}
      />
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 h-screen">
        {renderChatComponent()}
      </main>
    </div>
  );
};

export default App;