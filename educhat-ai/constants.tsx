import React from 'react';
import type { Subject } from './types';

const GeneralIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"></path><path d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4z"></path></svg>
);
const MathIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
);
const ScienceIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
);
const HistoryIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
);
const TechIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
);
const EnglishIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
);
const FinanceIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
);

export const GENERAL_SUBJECT: Subject = {
  name: 'General',
  description: '¡Pregunta lo que sea! Estoy aquí para ayudarte con cualquier tema.',
  icon: GeneralIcon,
  color: 'bg-gray-600',
  systemPrompt: 'Eres un asistente de IA de conocimiento general, útil y amigable. Tu objetivo es proporcionar información clara, concisa y precisa sobre una amplia variedad de temas. Adapta tu tono para ser alentador y de apoyo en un ambiente de aprendizaje.',
  topics: ['Explica la computación cuántica', 'Resume la Segunda Guerra Mundial', '¿Cómo funciona la fotosíntesis?', 'Consejos para aprender un nuevo idioma']
};

export const SUBJECTS: Subject[] = [
  { name: 'Matemáticas', description: 'Números, estructuras, espacio y cambio.', icon: MathIcon, color: 'bg-blue-600', systemPrompt: 'Eres un tutor experto en Matemáticas. Explica los conceptos de forma clara, concisa y con ejemplos. Mantén un lenguaje lo suficientemente simple para que un estudiante de secundaria lo entienda.', topics: ['Conceptos básicos de Álgebra', 'Fundamentos de Geometría', 'Introducción al Cálculo', 'Probabilidad y Estadística'] },
  { name: 'Biología', description: 'El estudio de la vida y los organismos vivos.', icon: ScienceIcon, color: 'bg-green-600', systemPrompt: 'Eres un tutor experto en Biología. Explica los conceptos de forma clara, concisa y con ejemplos. Mantén un lenguaje lo suficientemente simple para que un estudiante de secundaria lo entienda.', topics: ['Biología Celular', 'Genética y ADN', 'Ecología y Ecosistemas', 'Anatomía Humana'] },
  { name: 'Historia', description: 'Explora eventos pasados y su significado.', icon: HistoryIcon, color: 'bg-yellow-600', systemPrompt: 'Eres un tutor experto en Historia. Explica los eventos y su significado de forma clara y concisa. Mantén un lenguaje lo suficientemente simple para que un estudiante de secundaria lo entienda.', topics: ['Civilizaciones Antiguas', 'El Imperio Romano', 'Las Guerras Mundiales', 'La Guerra Fría'] },
  { name: 'Tecnología', description: 'Sumérgete en el mundo de la tecnología y la programación.', icon: TechIcon, color: 'bg-purple-600', systemPrompt: 'Eres un tutor experto en Tecnología y Ciencias de la Computación. Explica los conceptos de forma clara, concisa y con ejemplos. Proporciona fragmentos de código cuando sea útil. Mantén un lenguaje lo suficientemente simple para que un estudiante de secundaria lo entienda.', topics: ['Cómo funcionan las computadoras', 'Introducción a Python', 'Fundamentos de Desarrollo Web', 'Inteligencia Artificial 101'] },
  { name: 'Inglés', description: 'Mejora tus habilidades de lenguaje y comprensión.', icon: EnglishIcon, color: 'bg-red-600', systemPrompt: 'Eres un tutor experto en el idioma Inglés y su literatura. Explica la gramática, los conceptos literarios y las estrategias de comprensión de forma clara y concisa. Mantén un lenguaje lo suficientemente simple para que un estudiante de secundaria lo entienda.', topics: ['Gramática y Puntuación', 'Técnicas de Escritura de Ensayos', 'Análisis de Literatura', 'Obras de Shakespeare'] },
  { name: 'Finanzas', description: 'Entiende el dinero, las inversiones y los mercados.', icon: FinanceIcon, color: 'bg-indigo-600', systemPrompt: 'Eres un tutor experto en Finanzas y Economía. Explica conceptos sobre dinero, inversiones y mercados de forma clara y concisa. Mantén un lenguaje lo suficientemente simple para que un estudiante de secundaria lo entienda.', topics: ['Presupuesto Personal', 'Introducción a la Inversión', 'Entendiendo las Acciones', 'Conceptos básicos de Criptomonedas'] },
];