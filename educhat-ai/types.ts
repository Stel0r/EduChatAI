// Fix: Import React to address "Cannot find namespace 'React'" error.
import React from 'react';

export interface Subject {
  name:string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  systemPrompt: string;
  topics: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export interface Transcript {
  speaker: 'user' | 'model';
  text: string;
}

// Web Speech API Types
export interface SpeechRecognitionResult {
    isFinal: boolean;
    [index: number]: SpeechRecognitionAlternative;
}
export interface SpeechRecognitionAlternative {
    transcript: string;
    confidence: number;
}
export interface SpeechRecognitionResultList {
    length: number;
    item(index: number): SpeechRecognitionResult;
    [index: number]: SpeechRecognitionResult;
}
export interface SpeechRecognitionEvent extends Event {
    results: SpeechRecognitionResultList;
}
export interface SpeechRecognitionErrorEvent extends Event {
    error: 'no-speech' | 'audio-capture' | 'not-allowed' | 'network' | 'service-not-allowed' | 'bad-grammar' | 'language-not-supported';
    message: string;
}
export interface SpeechRecognition {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    start: () => void;
    stop: () => void;
    onresult: (event: SpeechRecognitionEvent) => void;
    onerror: (event: SpeechRecognitionErrorEvent) => void;
    onend: () => void;
}

declare global {
    interface Window {
        SpeechRecognition: { new (): SpeechRecognition };
        webkitSpeechRecognition: { new (): SpeechRecognition };
        webkitAudioContext: { new (): AudioContext };
    }
}