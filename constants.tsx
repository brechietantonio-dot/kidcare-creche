
import React from 'react';

export const COLORS = {
  primary: '#4F46E5', // Indigo 600
  secondary: '#EC4899', // Pink 500
  accent: '#F59E0B', // Amber 500
  success: '#10B981', // Emerald 500
  info: '#3B82F6', // Blue 500
};

export const MOCK_KIDS = [
  {
    id: '1',
    name: 'Alice Silva',
    birthDate: '2021-05-15',
    class: 'Berçário II',
    educatorId: 'edu1',
    photoUrl: 'https://picsum.photos/seed/alice/200/200',
    medicalInfo: { allergies: ['Glúten'], restrictions: ['Nenhuma'], medication: [] },
    dailyStatus: { mood: 'happy', food: 'excellent', sleep: '1h 30min', diapers: 4 }
  },
  {
    id: '2',
    name: 'Bernardo Costa',
    birthDate: '2020-11-20',
    class: 'Maternal I',
    educatorId: 'edu2',
    photoUrl: 'https://picsum.photos/seed/bernardo/200/200',
    medicalInfo: { allergies: [], restrictions: ['Sem lactose'], medication: ['Vitamina D'] },
    dailyStatus: { mood: 'tired', food: 'average', sleep: '45min', diapers: 3 }
  }
];

export const MOCK_PRODUCTS = [
  { id: 'p1', name: 'Uniforme de Verão (Kit)', price: 150.00, category: 'uniform', image: 'https://picsum.photos/seed/uni1/200/200', stock: 15, description: 'Camiseta + Bermuda oficial KiddieCare.' },
  { id: 'p2', name: 'Pacote de Fraldas G', price: 45.90, category: 'hygiene', image: 'https://picsum.photos/seed/fralda/200/200', stock: 50, description: 'Reposicão imediata para a sala.' },
  { id: 'p3', name: 'Kit Pintura Mágica', price: 29.90, category: 'kit', image: 'https://picsum.photos/seed/kit1/200/200', stock: 10, description: 'Giz de cera, tintas guache e avental.' },
];
