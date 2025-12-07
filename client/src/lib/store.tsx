import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Role = 'patient' | 'doctor' | 'admin';
export type RequestStatus = 'pending' | 'accepted' | 'completed';

export interface User {
  id: string;
  name: string;
  role: Role;
  approved?: boolean; // for doctors
  specialty?: string;
  experience?: string;
  scfhsId?: string;
  rating?: number;
  reviewCount?: number;
}

export interface Request {
  id: string;
  patientId: string;
  patientName: string;
  title: string;
  description: string;
  status: RequestStatus;
  doctorId?: string;
  doctorName?: string;
  report?: string;
  rating?: number;
  ratingComment?: string;
  createdAt: string;
  type: 'X-Ray' | 'MRI' | 'CT Scan' | 'Ultrasound';
}

interface AppContextType {
  currentUser: User | null;
  users: User[];
  requests: Request[];
  login: (role: Role, name?: string) => void;
  logout: () => void;
  registerDoctor: (data: { name: string, specialty: string, experience: string, scfhsId: string }) => void;
  addRequest: (request: Omit<Request, 'id' | 'status' | 'createdAt' | 'patientName' | 'patientId'>) => void;
  acceptRequest: (requestId: string) => void;
  submitReport: (requestId: string, report: string) => void;
  rateDoctor: (requestId: string, rating: number, comment?: string) => void;
  approveDoctor: (doctorId: string) => void;
  rejectDoctor: (doctorId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const MOCK_REQUESTS: Request[] = [
  {
    id: '1',
    patientId: 'p1',
    patientName: 'John Doe',
    title: 'Chest X-Ray Review',
    description: 'Persistent cough for 3 weeks. X-ray attached.',
    status: 'pending',
    createdAt: '2025-05-10',
    type: 'X-Ray'
  },
  {
    id: '2',
    patientId: 'p1',
    patientName: 'John Doe',
    title: 'Knee MRI Analysis',
    description: 'Injured while playing soccer. Need second opinion.',
    status: 'completed',
    doctorId: 'd1',
    doctorName: 'Dr. Sarah Smith',
    report: 'ACL tear confirmed. Surgery recommended.',
    rating: 5,
    ratingComment: 'Very detailed and helpful explanation!',
    createdAt: '2025-04-15',
    type: 'MRI'
  },
  {
    id: '3',
    patientId: 'p2',
    patientName: 'Alice Johnson',
    title: 'Head CT Scan',
    description: 'Migraines increasing in frequency.',
    status: 'accepted',
    doctorId: 'd1',
    doctorName: 'Dr. Sarah Smith',
    createdAt: '2025-05-12',
    type: 'CT Scan'
  }
];

const MOCK_USERS: User[] = [
  { id: 'd1', name: 'Dr. Sarah Smith', role: 'doctor', approved: true, specialty: 'Radiologist', rating: 4.8, reviewCount: 12 },
  { id: 'd2', name: 'Dr. James Wilson', role: 'doctor', approved: false, specialty: 'Neurologist', rating: 0, reviewCount: 0 },
  { id: 'p1', name: 'John Doe', role: 'patient' },
  { id: 'a1', name: 'Admin User', role: 'admin' },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [requests, setRequests] = useState<Request[]>(MOCK_REQUESTS);

  const login = (role: Role, name: string = 'Test User') => {
    // For prototype, we just pick the first user of that role or create a temp one
    const existingUser = users.find(u => u.role === role);
    if (existingUser) {
      setCurrentUser(existingUser);
    } else {
      const newUser = { id: Math.random().toString(), name, role };
      setUsers([...users, newUser]);
      setCurrentUser(newUser);
    }
  };

  const registerDoctor = (data: { name: string, specialty: string, experience: string, scfhsId: string }) => {
     const newUser: User = { 
       id: Math.random().toString(), 
       name: data.name, 
       role: 'doctor', 
       approved: false, 
       specialty: data.specialty,
       experience: data.experience,
       scfhsId: data.scfhsId,
       rating: 0,
       reviewCount: 0
     };
     setUsers([...users, newUser]);
     setCurrentUser(newUser);
  };

  const logout = () => setCurrentUser(null);

  const addRequest = (reqData: Omit<Request, 'id' | 'status' | 'createdAt' | 'patientName' | 'patientId'>) => {
    if (!currentUser) return;
    const newRequest: Request = {
      ...reqData,
      id: Math.random().toString(),
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
      patientId: currentUser.id,
      patientName: currentUser.name,
    };
    setRequests([newRequest, ...requests]);
  };

  const acceptRequest = (requestId: string) => {
    if (!currentUser || currentUser.role !== 'doctor') return;
    setRequests(requests.map(req => 
      req.id === requestId 
        ? { ...req, status: 'accepted', doctorId: currentUser.id, doctorName: currentUser.name } 
        : req
    ));
  };

  const submitReport = (requestId: string, report: string) => {
    setRequests(requests.map(req => 
      req.id === requestId 
        ? { ...req, status: 'completed', report } 
        : req
    ));
  };

  const rateDoctor = (requestId: string, rating: number, comment?: string) => {
    const req = requests.find(r => r.id === requestId);
    if (!req || !req.doctorId) return;

    // Update request with rating
    setRequests(requests.map(r => 
      r.id === requestId ? { ...r, rating, ratingComment: comment } : r
    ));

    // Update doctor stats
    setUsers(users.map(u => {
      if (u.id === req.doctorId) {
        const currentTotal = (u.rating || 0) * (u.reviewCount || 0);
        const newCount = (u.reviewCount || 0) + 1;
        const newRating = (currentTotal + rating) / newCount;
        return { ...u, rating: parseFloat(newRating.toFixed(1)), reviewCount: newCount };
      }
      return u;
    }));
  };

  const approveDoctor = (doctorId: string) => {
    setUsers(users.map(u => 
      u.id === doctorId ? { ...u, approved: true } : u
    ));
  };

  const rejectDoctor = (doctorId: string) => {
    // In a real app, this might just mark as rejected or delete. 
    // For now, we'll remove them from the list or keep them as unapproved?
    // Let's remove them to simulate rejection/deletion
    setUsers(users.filter(u => u.id !== doctorId));
  };

  return (
    <AppContext.Provider value={{ 
      currentUser, 
      users, 
      requests, 
      login, 
      logout, 
      registerDoctor,
      addRequest, 
      acceptRequest, 
      submitReport, 
      rateDoctor, 
      approveDoctor,
      rejectDoctor
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
