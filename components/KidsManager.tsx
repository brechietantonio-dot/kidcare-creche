
import React from 'react';
import { MOCK_KIDS } from '../constants';

const KidsManager: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-slate-800">Gestão de Crianças</h3>
        <div className="flex gap-3">
          <button className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-50">
            <i className="fas fa-file-export mr-2"></i> Exportar
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md hover:bg-indigo-700 transition-all">
            <i className="fas fa-plus mr-2"></i> Adicionar Criança
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {MOCK_KIDS.map(kid => (
          <div key={kid.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all group">
            <div className="h-24 bg-indigo-50 group-hover:bg-indigo-100 transition-colors flex items-end px-6">
              <img src={kid.photoUrl} alt={kid.name} className="w-16 h-16 rounded-2xl border-4 border-white translate-y-6 object-cover shadow-sm" />
            </div>
            <div className="pt-10 p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-lg text-slate-800">{kid.name}</h4>
                  <p className="text-sm text-slate-500">{kid.class}</p>
                </div>
                <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase">Presente</span>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <i className="fas fa-birthday-cake text-pink-400 w-4"></i>
                  <span>Nascimento: {new Date(kid.birthDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <i className="fas fa-notes-medical text-red-400 w-4"></i>
                  <span>Alergias: {kid.medicalInfo.allergies.length ? kid.medicalInfo.allergies.join(', ') : 'Nenhuma'}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button className="text-xs font-bold text-indigo-600 bg-indigo-50 py-2 rounded-lg hover:bg-indigo-100">
                  Ficha Completa
                </button>
                <button className="text-xs font-bold text-slate-600 bg-slate-50 py-2 rounded-lg hover:bg-slate-100">
                  Diário Digital
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KidsManager;
