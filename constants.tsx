
import { UserRole, Enrollment, Payment, TrainingSession, ProfessionalPlayer } from './types';

export const MOCK_USER_MASTER = {
  id: 'u0',
  name: 'Director General',
  email: 'master@neb.com',
  role: UserRole.MASTER,
  joinDate: '2019-01-01'
};

export const MOCK_USER_PLAYER = {
  id: 'u1',
  name: 'Santiago Pérez',
  email: 'santiago@neb.com',
  role: UserRole.PLAYER,
  category: 'Juvenil (14-17)',
  joinDate: '2023-08-15'
};

export const MOCK_USER_COACH = {
  id: 'u2',
  name: 'Carlos Mendoza',
  email: 'coach@baloncestoneb.com',
  role: UserRole.COACH,
  category: 'Multi-Categoría',
  joinDate: '2021-01-10'
};

export const MOCK_USER_ADMIN = {
  id: 'u3',
  name: 'Admin Finanzas',
  email: 'admin@baloncestoneb.com',
  role: UserRole.ADMIN,
  joinDate: '2020-01-01'
};

export const PENDING_ENROLLMENTS: Enrollment[] = [
  { 
    id: 'e1', 
    playerName: 'Mateo Rojas', 
    playerCedula: '10203040',
    parentName: 'Lucía Rojas', 
    parentPhone: '555-0101',
    email: 'mateo@mail.com', 
    category: 'Mini Basket (6-9)', 
    status: 'pending', 
    date: '2024-03-20' 
  },
];

export const PAYMENTS_HISTORY: Payment[] = [
  { id: 'p1', playerId: 'u1', playerName: 'Santiago Pérez', amount: 80, month: 'Marzo', dueDate: '2024-03-05', status: 'paid', paymentDate: '2024-03-04' },
  { id: 'p2', playerId: 'u1', playerName: 'Santiago Pérez', amount: 80, month: 'Abril', dueDate: '2024-04-05', status: 'pending' },
];

export const SCHEDULE: TrainingSession[] = [
  { id: 's1', title: 'Fundamentos de Tiro', time: '16:00 - 17:30', category: 'Infantil', location: 'Cancha Central NEB' },
  { id: 's2', title: 'Táctica Ofensiva', time: '18:00 - 19:30', category: 'Juvenil', location: 'Cancha 2' },
];

export const PROFESSIONAL_PLAYERS: ProfessionalPlayer[] = [
  {
    id: 'pro1',
    name: 'Carlos Rodríguez',
    position: 'Base',
    currentTeam: 'Cocodrilos de Caracas',
    league: 'LPB Venezuela',
    country: 'Venezuela',
    graduationYear: 2015,
    achievements: ['Campeón LPB 2022', 'MVP Temporada Regular 2021'],
    stats: { points: 18.5, rebounds: 4.2, assists: 8.3 }
  },
  {
    id: 'pro2',
    name: 'Andrés Martínez',
    position: 'Alero',
    currentTeam: 'Bucaros de Bucaramanga',
    league: 'Liga Profesional Colombia',
    country: 'Colombia',
    graduationYear: 2016,
    achievements: ['Mejor Defensor 2023', 'All-Star Liga Profesional'],
    stats: { points: 15.8, rebounds: 6.5, assists: 3.1 }
  },
  {
    id: 'pro3',
    name: 'Miguel Sánchez',
    position: 'Pívot',
    currentTeam: 'Real Estelí',
    league: 'Liga Superior Nicaragua',
    country: 'Nicaragua',
    graduationYear: 2014,
    achievements: ['Campeón Nacional 2020-2022', 'Líder en Rebotes'],
    stats: { points: 12.3, rebounds: 10.8, assists: 1.5 }
  },
  {
    id: 'pro4',
    name: 'Juan Pérez',
    position: 'Escolta',
    currentTeam: 'Leones de Ponce',
    league: 'BSN Puerto Rico',
    country: 'Puerto Rico',
    graduationYear: 2017,
    achievements: ['Rookie del Año 2018', '3er Mejor Anotador'],
    stats: { points: 20.1, rebounds: 3.8, assists: 4.5 }
  },
  {
    id: 'pro5',
    name: 'Diego Ramírez',
    position: 'Ala-Pívot',
    currentTeam: 'Halcones de Xalapa',
    league: 'LNBP México',
    country: 'México',
    graduationYear: 2018,
    achievements: ['Campeón LNBP 2023', 'Selección Nacional'],
    stats: { points: 14.2, rebounds: 8.7, assists: 2.3 }
  },
  {
    id: 'pro6',
    name: 'Luis Fernández',
    position: 'Base',
    currentTeam: 'Universidad Católica',
    league: 'Liga Nacional Chile',
    country: 'Chile',
    graduationYear: 2019,
    achievements: ['Mejor Base Joven 2022', 'Subcampeón Nacional'],
    stats: { points: 11.5, rebounds: 3.2, assists: 7.8 }
  }
];
