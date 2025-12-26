
import React, { useState } from 'react';
import { MOCK_PRODUCTS } from '../constants';

const InternalShop: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [cartCount, setCartCount] = useState(0);

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'uniform', label: 'Uniformes' },
    { id: 'hygiene', label: 'Higiene' },
    { id: 'kit', label: 'Kits Pedagógicos' },
    { id: 'food', label: 'Lanches' },
  ];

  const filteredProducts = activeCategory === 'all' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Loja KiddieCare 🛒</h3>
          <p className="text-slate-500">Itens essenciais entregues diretamente na sala da criança.</p>
        </div>
        <button className="relative bg-white border border-slate-200 p-3 rounded-2xl text-slate-600 hover:bg-slate-50 shadow-sm">
          <i className="fas fa-shopping-cart text-xl"></i>
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white font-bold">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              activeCategory === cat.id 
              ? 'bg-indigo-600 text-white shadow-md' 
              : 'bg-white border border-slate-200 text-slate-500 hover:border-slate-300'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col hover:shadow-lg transition-all">
            <div className="h-48 overflow-hidden relative">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-indigo-700 font-bold text-sm shadow-sm">
                R$ {product.price.toFixed(2)}
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex-1">
                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">{product.category}</span>
                <h4 className="font-bold text-slate-800 mt-1">{product.name}</h4>
                <p className="text-xs text-slate-500 mt-2 line-clamp-2">{product.description}</p>
                <p className="text-[10px] text-slate-400 mt-2">📦 {product.stock} unidades em estoque</p>
              </div>
              <button 
                onClick={() => setCartCount(prev => prev + 1)}
                className="mt-6 w-full bg-slate-900 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                <i className="fas fa-cart-plus"></i> Comprar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100 flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center text-white shrink-0">
          <i className="fas fa-lightbulb"></i>
        </div>
        <div>
          <h5 className="font-bold text-amber-900">Assinatura de Consumíveis</h5>
          <p className="text-amber-800 text-sm mt-1">Lembramos que você pode ativar a reposição automática de fraldas e lenços umedecidos para evitar que acabem durante o dia.</p>
          <button className="mt-4 text-amber-900 font-bold text-sm underline hover:text-amber-950">Configurar assinaturas</button>
        </div>
      </div>
    </div>
  );
};

export default InternalShop;
