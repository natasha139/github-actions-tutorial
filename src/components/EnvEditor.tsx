import { useState } from 'react';
import { Save, ShieldAlert, FileCode2, GitCommit, AlertTriangle, CheckCircle2 } from 'lucide-react';

export function EnvEditor() {
  const [content, setContent] = useState('API_KEY=sk_live_1234567890abcdef\nDB_PASSWORD=super_secret_password_do_not_share\n');
  const [saved, setSaved] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [commitResult, setCommitResult] = useState<'idle' | 'rejected'>('idle');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleCommit = () => {
    setShowConfirm(false);
    setCommitResult('rejected');
    setTimeout(() => setCommitResult('idle'), 5000);
  };

  return (
    <div className="my-12 p-6 md:p-8 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h3 className="text-white font-bold text-xl flex items-center gap-2">
          <span className="bg-slate-800 text-emerald-400 p-2 rounded-lg"><FileCode2 size={20} /></span>
          交互式 .env 编辑器
        </h3>
        <div className="flex flex-wrap gap-3">
          <button 
            onClick={handleSave} 
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
          >
            <Save size={18} /> {saved ? '已保存到本地' : '保存 .env 文件'}
          </button>
          <button 
            onClick={() => setShowConfirm(true)} 
            className="bg-slate-700 hover:bg-slate-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
          >
            <GitCommit size={18} /> 提交到 Git
          </button>
        </div>
      </div>
      
      {commitResult === 'rejected' && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-5 mb-6 flex items-start gap-3">
          <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={24} />
          <div>
            <p className="text-emerald-400 font-bold text-[15px] mb-1.5">提交被拦截！</p>
            <p className="text-emerald-300/80 text-sm leading-relaxed">
              好险！你的 <code>.gitignore</code> 文件中已经包含了 <code>.env</code>，Git 拒绝了这次提交，成功保护了你的密钥。这就是为什么配置 <code>.gitignore</code> 如此重要！
            </p>
          </div>
        </div>
      )}

      <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-5 mb-6 flex items-start gap-3">
        <ShieldAlert className="text-rose-400 shrink-0 mt-0.5" size={24} />
        <div>
          <p className="text-rose-400 font-bold text-[15px] mb-1.5">安全警告：绝对不要将此文件提交到版本控制！</p>
          <p className="text-rose-300/80 text-sm leading-relaxed">
            .env 文件包含真实的敏感密钥。请务必确保 <code>.env</code> 已经添加到了你的 <code>.gitignore</code> 文件中。在云端 CI/CD（如 GitHub Actions）中，你应该使用 <strong>GitHub Secrets</strong> 来存储这些值，而不是上传这个文件。
          </p>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute top-0 left-0 w-full h-8 bg-slate-950/50 rounded-t-xl border-b border-slate-800 flex items-center px-4">
          <span className="text-slate-500 text-xs font-mono">.env</span>
        </div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full h-48 bg-slate-950 text-emerald-400 p-4 pt-12 rounded-xl font-mono text-[15px] border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none resize-y leading-relaxed"
          spellCheck={false}
          placeholder="在这里输入你的环境变量..."
        />
      </div>

      {showConfirm && (
        <div className="fixed inset-0 bg-slate-900/80 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center gap-3 text-rose-600 mb-4">
              <AlertTriangle size={28} />
              <h3 className="text-xl font-bold">确认提交？</h3>
            </div>
            <p className="text-slate-700 mb-6 font-medium leading-relaxed">
              你正在尝试将 <code>.env</code> 文件提交到版本控制系统。这可能会导致你的 API Key 和数据库密码泄露给所有人！你确定要继续吗？
            </p>
            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => setShowConfirm(false)} 
                className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-bold transition-colors"
              >
                取消
              </button>
              <button 
                onClick={handleCommit} 
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold transition-colors"
              >
                执意提交
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
