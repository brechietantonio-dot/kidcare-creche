
import React from 'react';

const Financial: React.FC = () => {
  const invoices = [
    { id: 'inv-1', desc: 'Mensalidade Julho/2024', date: '05/07/2024', amount: 850.00, status: 'paid' },
    { id: 'inv-2', desc: 'Kit Uniforme de Verão', date: '10/06/2024', amount: 150.00, status: 'paid' },
    { id: 'inv-3', desc: 'Mensalidade Junho/2024', date: '05/06/2024', amount: 850.00, status: 'paid' },
    { id: 'inv-4', desc: 'Mensalidade Agosto/2024', date: '05/08/2024', amount: 850.00, status: 'pending' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-lg">
          <p className="text-indigo-100 text-xs font-bold uppercase tracking-widest mb-1">Próximo Vencimento</p>
          <p className="text-3xl font-bold mb-4">R$ 850,00</p>
          <div className="flex justify-between items-center text-sm font-medium">
            <span>Vence em: 05/08</span>
            <button className="bg-white text-indigo-600 px-4 py-1.5 rounded-lg font-bold text-xs hover:bg-indigo-50">Pagar Agora</button>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Total Pago (2024)</p>
          <p className="text-3xl font-bold text-slate-800 mb-4">R$ 5.250,00</p>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500 w-[58%]"></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Pendente</p>
          <p className="text-3xl font-bold text-slate-800 mb-4">R$ 0,00</p>
          <span className="text-emerald-500 text-xs font-bold flex items-center gap-1">
            <i className="fas fa-check-circle"></i> Tudo em dia!
          </span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h4 className="font-bold text-slate-800">Histórico de Faturas</h4>
          <button className="text-indigo-600 text-sm font-bold hover:underline">Download Extrato PDF</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase font-bold tracking-widest">
                <th className="px-6 py-4">Descrição</th>
                <th className="px-6 py-4">Data</th>
                <th className="px-6 py-4">Valor</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-800">{inv.desc}</p>
                    <p className="text-[10px] text-slate-400">REF: {inv.id}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{inv.date}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">R$ {inv.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                      inv.status === 'paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {inv.status === 'paid' ? 'Pago' : 'Pendente'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 transition-all">
                      <i className="fas fa-download"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
        <div className="relative z-10">
          <h4 className="text-xl font-bold mb-2">Métodos de Pagamento Integrados</h4>
          <p className="text-slate-400 text-sm max-w-md">Aceitamos Pix, MB Way, Cartões de Crédito e Transferência Direta. Pagamentos confirmados na hora atualizam seu diário financeiro.</p>
          <div className="flex gap-4 mt-6">
            <div className="h-8 bg-white/10 rounded px-3 flex items-center gap-2"><i className="fab fa-cc-visa"></i> <span className="text-[10px] font-bold">VISA</span></div>
            <div className="h-8 bg-white/10 rounded px-3 flex items-center gap-2"><i className="fab fa-cc-mastercard"></i> <span className="text-[10px] font-bold">MASTER</span></div>
            <div className="h-8 bg-white/10 rounded px-3 flex items-center gap-2 font-bold text-xs flex items-center">PIX</div>
          </div>
        </div>
        <div className="relative z-10">
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition-all">
            Gerenciar Cartões
          </button>
        </div>
        <i className="fas fa-shield-alt absolute -right-6 -bottom-6 text-white/5 text-[200px] -rotate-12"></i>
      </div>
    </div>
  );
};

export default Financial;
