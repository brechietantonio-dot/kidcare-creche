
import React, { useState } from 'react';
import { generateActivityPlan } from '../geminiService';

const Pedagogical: React.FC = () => {
  const [ageGroup, setAgeGroup] = useState('2-3 anos');
  const [theme, setTheme] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<any>(null);

  const handleGenerate = async () => {
    if (!theme) return;
    setLoading(true);
    try {
      const result = await generateActivityPlan(ageGroup, theme);
      setPlan(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h4 className="font-bold text-lg mb-4">Assistente IA Pedagógico</h4>
            <p className="text-sm text-slate-500 mb-6">Gere sugestões de atividades alinhadas com a BNCC/Orientação Curricular usando inteligência artificial.</p>
            
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Faixa Etária</label>
                <select 
                  value={ageGroup}
                  onChange={(e) => setAgeGroup(e.target.value)}
                  className="w-full bg-slate-50 border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                >
                  <option>0-1 ano (Berçário)</option>
                  <option>1-2 anos</option>
                  <option>2-3 anos</option>
                  <option>3-5 anos</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Tema da Atividade</label>
                <input 
                  type="text" 
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  placeholder="Ex: Primavera, Cores, Animais..."
                  className="w-full bg-slate-50 border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <button 
                onClick={handleGenerate}
                disabled={loading || !theme}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-sm shadow-md hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <i className="fas fa-spinner animate-spin"></i> : <i className="fas fa-wand-magic-sparkles"></i>}
                Gerar Sugestão
              </button>
            </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
            <h5 className="font-bold text-indigo-900 text-sm mb-2">Dica Pedagógica do Dia</h5>
            <p className="text-indigo-800 text-xs leading-relaxed">Promover o livre brincar fortalece a autonomia e a criatividade. Tente oferecer materiais não estruturados hoje!</p>
          </div>
        </div>

        <div className="lg:col-span-2">
          {plan ? (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-slate-900">{plan.titulo}</h3>
                <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full uppercase">{ageGroup}</span>
              </div>
              
              <div>
                <h5 className="text-sm font-bold text-indigo-600 mb-2 uppercase tracking-widest">Objetivo</h5>
                <p className="text-slate-700">{plan.objetivo}</p>
              </div>

              <div>
                <h5 className="text-sm font-bold text-indigo-600 mb-2 uppercase tracking-widest">Materiais Necessários</h5>
                <ul className="grid grid-cols-2 gap-2">
                  {plan.materiais.map((item: string, i: number) => (
                    <li key={i} className="text-sm text-slate-600 flex items-center gap-2">
                      <i className="fas fa-check text-xs text-emerald-500"></i> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="text-sm font-bold text-indigo-600 mb-2 uppercase tracking-widest">Passo a Passo</h5>
                <ol className="space-y-4">
                  {plan.passoAPasso.map((step: string, i: number) => (
                    <li key={i} className="flex gap-4">
                      <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shrink-0">{i+1}</span>
                      <p className="text-sm text-slate-700 leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-50">
                <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold text-sm">Salvar no Planejamento</button>
                <button className="bg-white border border-slate-200 text-slate-600 px-6 py-2 rounded-xl font-bold text-sm">Imprimir</button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 h-full flex flex-col items-center justify-center text-slate-400 p-12">
              <i className="fas fa-magic text-5xl mb-4 text-slate-200"></i>
              <p className="text-center font-medium">Use o formulário ao lado para gerar um plano de aula inteligente para sua turma.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pedagogical;
