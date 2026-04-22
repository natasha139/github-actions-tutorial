import { Lightbulb } from 'lucide-react';

export function MetaphorBox({ title, description }: { title: string, description: string }) {
  return (
    <div className="bg-amber-50 border-l-4 border-amber-400 p-5 my-8 rounded-r-xl shadow-sm">
      <div className="flex items-center gap-2 mb-3 text-amber-800 font-bold text-lg">
        <Lightbulb size={24} className="text-amber-500" />
        <h3>类比优先：{title}</h3>
      </div>
      <p className="text-amber-900 text-[15px] leading-relaxed font-medium">{description}</p>
    </div>
  );
}
