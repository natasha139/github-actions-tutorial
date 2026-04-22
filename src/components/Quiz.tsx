import { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';

export function Quiz({ question, options, correctAnswer, explanation }: { question: string, options: string[], correctAnswer: number, explanation: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="my-10 p-6 md:p-8 bg-white rounded-2xl border-2 border-indigo-50 shadow-sm">
      <h3 className="font-bold text-xl text-indigo-900 mb-6 flex items-center gap-2">
        <span className="bg-indigo-100 text-indigo-800 p-1.5 rounded-lg"><HelpCircle size={20} /></span>
        实战测验
      </h3>
      <p className="text-slate-800 mb-6 font-medium text-lg leading-relaxed">{question}</p>
      
      <div className="space-y-3 mb-8">
        {options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => !submitted && setSelected(idx)}
            className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all ${
              selected === idx 
                ? 'border-indigo-500 bg-indigo-50 ring-4 ring-indigo-50/50' 
                : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50'
            } ${submitted ? 'cursor-default' : 'cursor-pointer'} font-medium text-slate-700`}
          >
            {opt}
          </button>
        ))}
      </div>

      {!submitted ? (
        <button 
          onClick={() => setSubmitted(true)}
          disabled={selected === null}
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 transition-colors shadow-md w-full md:w-auto"
        >
          提交答案
        </button>
      ) : (
        <div className={`p-5 rounded-xl flex items-start gap-4 border-2 ${selected === correctAnswer ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
          {selected === correctAnswer ? (
            <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={24} />
          ) : (
            <XCircle className="text-rose-600 shrink-0 mt-0.5" size={24} />
          )}
          <div>
            <p className={`font-bold text-lg mb-2 ${selected === correctAnswer ? 'text-emerald-800' : 'text-rose-800'}`}>
              {selected === correctAnswer ? '回答正确！' : '再想想看？'}
            </p>
            <p className="text-[15px] text-slate-700 leading-relaxed font-medium">{explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
