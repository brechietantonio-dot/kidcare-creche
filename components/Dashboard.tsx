
import React from 'react';
import { UserRole } from '../types';

interface DashboardProps {
  role: UserRole;
}

const Dashboard: React.FC<DashboardProps> = ({ role }) => {
  const stats = [
    { label: 'Crianças Ativas', value: '42', icon: 'fa-child', color: 'bg-blue-500' },
    { label: 'Presenças Hoje', value: '38', icon: 'fa-check-circle', color: 'bg-emerald-500' },
    { label: 'Mensagens Pendentes', value: '12', icon: 'fa-envelope', color: 'bg-amber-500' },
    { label: 'Avisos Ativos', value: '3', icon: 'fa-bullhorn', color: 'bg-indigo-500' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Olá, {role === UserRole.PARENT ? 'Pai/Mãe' : 'Educador(a)'}! 👋</h3>
          <p className="text-slate-500">Aqui está o resumo do dia na KiddieCare.</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-semibold shadow-md shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2">
          <i className="fas fa-plus"></i> Novo Aviso
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-bold text-lg">Comunicados Recentes</h4>
            <button className="text-indigo-600 text-sm font-semibold hover:underline">Ver todos</button>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Passeio ao Aquário', date: 'Hoje, 09:30', content: 'Lembramos a todos os pais de trazerem o protetor solar e chapéu.', type: 'event' },
              { title: 'Reunião de Pais', date: 'Amanhã, 18:00', content: 'Discussão sobre o planejamento do próximo semestre.', type: 'meeting' },
              { title: 'Manutenção de Sistema', date: '25 Jun, 22:00', content: 'App ficará indisponível para atualização.', type: 'alert' }
            ].map((ann, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl border border-slate-50 hover:border-slate-100 transition-colors">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-slate-50 flex items-center justify-center">
                  <i className={`fas ${ann.type === 'event' ? 'fa-calendar' : ann.type === 'meeting' ? 'fa-users' : 'fa-triangle-exclamation'} text-slate-400`}></i>
                </div>
                <div>
                  <h5 className="font-semibold text-slate-800">{ann.title}</h5>
                  <p className="text-xs text-slate-400 mb-1">{ann.date}</p>
                  <p className="text-sm text-slate-600">{ann.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-indigo-600 rounded-2xl shadow-lg p-6 text-white overflow-hidden relative">
          <div className="relative z-10">
            <h4 className="font-bold text-xl mb-2">Loja da Creche</h4>
            <p className="text-indigo-100 text-sm mb-6">Precisa de fraldas ou uniformes novos? Peça agora e receba na sala da criança!</p>
            <button className="bg-white text-indigo-600 px-6 py-2 rounded-xl font-bold text-sm shadow-xl">
              Acessar Loja
            </button>
          </div>
          <i className="fas fa-shopping-bag absolute -right-4 -bottom-4 text-white/10 text-9xl -rotate-12"></i>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
