import { ArrowDown, GitCommit } from 'lucide-react';

export function TraceFlow({ startAction, steps }: { startAction: string, steps: string[] }) {
  return (
    <div className="my-8 p-6 md:p-8 bg-white rounded-2xl border border-slate-200 shadow-sm">
      <h3 className="font-bold text-xl text-slate-800 mb-6 flex items-center gap-2">
        <span className="bg-indigo-100 text-indigo-800 p-1.5 rounded-lg"><GitCommit size={20} /></span>
        顺藤摸瓜：数据流向追踪
      </h3>
      
      <div className="bg-indigo-600 text-white px-5 py-3 rounded-xl font-bold text-center mb-6 shadow-md max-w-md mx-auto relative z-10">
        起点：{startAction}
      </div>
      
      <div className="flex flex-col items-center relative">
        {/* Vertical Line */}
        <div className="absolute top-0 bottom-0 w-0.5 bg-indigo-100 -z-0"></div>
        
        {steps.map((step, index) => (
          <div key={index} className="flex flex-col items-center w-full relative z-10">
            <ArrowDown className="text-indigo-300 my-3" size={24} />
            <div className="bg-white border-2 border-indigo-50 px-5 py-4 rounded-xl w-full max-w-md text-center text-[15px] font-medium text-slate-700 shadow-sm hover:border-indigo-200 transition-colors">
              {step}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
