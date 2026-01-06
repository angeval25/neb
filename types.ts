
export enum UserRole {
  MASTER = 'master',
  ADMIN = 'admin',
  COACH = 'coach',
  PLAYER = 'player',
  GUEST = 'guest'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  category?: string;
  joinDate: string;
}

export interface Enrollment {
  id: string;
  playerName: string;
  playerCedula: string;
  parentName: string;
  parentPhone: string;
  email: string;
  category: string;
  status: 'pending' | 'accepted' | 'rejected';
  date: string;
  photoUrl?: string;
}

export interface Payment {
  id: string;
  playerId: string;
  playerName: string;
  amount: number;
  month: string;
  dueDate: string;
  status: 'paid' | 'pending' | 'late';
  paymentDate?: string;
}

// Added missing TrainingSession interface export
export interface TrainingSession {
  id: string;
  title: string;
  time: string;
  category: string;
  location: string;
}

export interface LandingData {
  headline: string;
  subheadline: string;
  location: string;
  phone: string;
  email: string;
  gallery: string[];
}

export interface ProfessionalPlayer {
  id: string;
  name: string;
  position: string;
  currentTeam: string;
  league: string;
  country?: string;
  photoUrl?: string;
  achievements?: string[];
  graduationYear?: number;
  stats?: {
    points?: number;
    rebounds?: number;
    assists?: number;
  };
}
