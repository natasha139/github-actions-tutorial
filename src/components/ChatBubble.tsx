import { motion } from 'motion/react';

export function ChatBubble({ role, name, text, avatar }: { role: 'student' | 'teacher', name: string, text: string, avatar: string }) {
  const isStudent = role === 'student';
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex w-full mb-4 ${isStudent ? 'justify-end' : 'justify-start'}`}
    >
      <div className={`flex max-w-[80%] ${isStudent ? 'flex-row-reverse' : 'flex-row'} items-end gap-2`}>
        <div className="text-2xl mb-1">{avatar}</div>
        <div className={`flex flex-col ${isStudent ? 'items-end' : 'items-start'}`}>
          <span className="text-xs text-slate-500 mb-1 mx-1">{name}</span>
          <div className={`px-4 py-2.5 rounded-2xl text-[15px] leading-relaxed shadow-sm border ${isStudent ? 'bg-indigo-600 text-white rounded-br-sm border-indigo-700' : 'bg-white text-slate-800 rounded-bl-sm border-slate-200'}`}>
            {text}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
