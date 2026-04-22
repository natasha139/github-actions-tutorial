export function CodeTranslation({ code, translation }: { code: string, translation: string }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 my-6">
      <div className="flex-1 bg-slate-900 text-emerald-400 p-5 rounded-xl font-mono text-sm overflow-x-auto whitespace-pre shadow-inner">
        {code}
      </div>
      <div className="flex-1 bg-indigo-50 text-indigo-900 p-5 rounded-xl text-sm whitespace-pre-line border border-indigo-100 shadow-sm leading-relaxed">
        {translation}
      </div>
    </div>
  );
}
