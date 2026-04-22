/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { chapters } from './data/chapters';
import { ChatBubble } from './components/ChatBubble';
import { CodeTranslation } from './components/CodeTranslation';
import { MetaphorBox } from './components/MetaphorBox';
import { TraceFlow } from './components/TraceFlow';
import { Quiz } from './components/Quiz';
import { EnvEditor } from './components/EnvEditor';
import { BookOpen, Code2, Cloud, ChevronRight, Menu, X, Key, Zap, ShieldCheck, Lock, Database, CheckCircle } from 'lucide-react';

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState(chapters[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const activeChapter = chapters.find(c => c.id === activeChapterId) || chapters[0];

  const icons = [BookOpen, Code2, Cloud, Key, Zap, ShieldCheck, Lock, Database, CheckCircle];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-800">
      {/* Mobile Header */}
      <div className="md:hidden bg-indigo-900 text-white p-4 flex justify-between items-center sticky top-0 z-20 shadow-md">
        <h1 className="font-bold text-lg">Actions 交互教程</h1>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed md:sticky top-0 left-0 h-screen w-64 bg-indigo-900 text-white p-6 
        transition-transform duration-300 ease-in-out z-10 shadow-xl
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="hidden md:block mb-8">
          <h1 className="font-bold text-2xl tracking-tight leading-snug">
            Actions<br/>
            <span className="text-indigo-300">交互教程</span>
          </h1>
        </div>
        <nav className="space-y-2">
          {chapters.map((chapter, idx) => {
            const Icon = icons[idx % icons.length];
            const isActive = activeChapterId === chapter.id;
            return (
              <button
                key={chapter.id}
                onClick={() => {
                  setActiveChapterId(chapter.id);
                  setIsSidebarOpen(false);
                  window.scrollTo(0, 0);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors ${
                  isActive 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-indigo-200' : 'text-indigo-400'} />
                <span className="font-medium text-[15px]">{chapter.title}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 max-w-4xl mx-auto w-full">
        <header className="mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            {activeChapter.title}
          </h2>
          <div className="h-1.5 w-20 bg-indigo-500 rounded-full"></div>
        </header>

        <MetaphorBox 
          title={activeChapter.metaphor.title} 
          description={activeChapter.metaphor.description} 
        />

        <TraceFlow 
          startAction={activeChapter.trace.startAction} 
          steps={activeChapter.trace.steps} 
        />

        <div className="my-12">
          <h3 className="font-bold text-xl text-slate-800 mb-6 flex items-center gap-2">
            <span className="bg-indigo-100 text-indigo-800 p-1.5 rounded-lg"><Code2 size={20} /></span>
            情景对话：原理解析
          </h3>
          <div className="bg-white p-5 md:p-8 rounded-2xl shadow-sm border border-slate-200">
            {activeChapter.chat.map((msg, idx) => (
              <ChatBubble 
                key={idx} 
                role={msg.role as 'student' | 'teacher'} 
                name={msg.name} 
                text={msg.text} 
                avatar={msg.avatar} 
              />
            ))}
          </div>
        </div>

        <div className="my-12">
          <h3 className="font-bold text-xl text-slate-800 mb-6 flex items-center gap-2">
            <span className="bg-indigo-100 text-indigo-800 p-1.5 rounded-lg"><BookOpen size={20} /></span>
            代码 ↔ 大白话翻译
          </h3>
          {activeChapter.codeTranslations.map((ct, idx) => (
            <CodeTranslation key={idx} code={ct.code} translation={ct.translation} />
          ))}
        </div>

        {/* Interactive Component Injection */}
        {/* @ts-ignore */}
        {activeChapter.interactiveComponent === 'EnvEditor' && <EnvEditor />}

        <Quiz 
          question={activeChapter.quiz.question}
          options={activeChapter.quiz.options}
          correctAnswer={activeChapter.quiz.correctAnswer}
          explanation={activeChapter.quiz.explanation}
        />

        {/* Next Chapter Button */}
        {chapters.findIndex(c => c.id === activeChapterId) < chapters.length - 1 && (
          <div className="mt-16 flex justify-end">
            <button 
              onClick={() => {
                const currentIndex = chapters.findIndex(c => c.id === activeChapterId);
                setActiveChapterId(chapters[currentIndex + 1].id);
                window.scrollTo(0, 0);
              }}
              className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3.5 rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-md"
            >
              下一章：{chapters[chapters.findIndex(c => c.id === activeChapterId) + 1].title}
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
