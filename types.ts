
export enum UserRole {
  ADMIN = 'ADMIN',
  EDUCATOR = 'EDUCATOR',
  PARENT = 'PARENT',
  FINANCIAL = 'FINANCIAL'
}

export interface Child {
  id: string;
  name: string;
  birthDate: string;
  class: string;
  educatorId: string;
  photoUrl: string;
  medicalInfo: {
    allergies: string[];
    restrictions: string[];
    medication: string[];
  };
  dailyStatus: {
    mood: 'happy' | 'neutral' | 'tired' | 'sad';
    food: 'excellent' | 'good' | 'average' | 'poor';
    sleep: string;
    diapers: number;
  };
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
  isMe: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'uniform' | 'school' | 'hygiene' | 'kit' | 'food';
  image: string;
  stock: number;
  description: string;
}

export interface Invoice {
  id: string;
  childId: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  description: string;
}
