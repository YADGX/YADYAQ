import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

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

// Start with empty/admin-only data for dynamic feel
const INITIAL_USERS: User[] = [
  { id: 'a1', name: 'Admin User', role: 'admin' },
];

export function AppProvider({ children }: { children: ReactNode }) {
  // Try to load from localStorage first
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [requests, setRequests] = useState<Request[]>(() => {
    const saved = localStorage.getItem('requests');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  const login = (role: Role, name: string = 'User') => {
    // Attempt to find existing user first
    const existingUser = users.find(u => u.role === role && (u.name === name || u.name.toLowerCase() === name.toLowerCase()));
    
    if (existingUser) {
      setCurrentUser(existingUser);
    } else {
      // If patient, auto-create account for demo flow "Login"
      // If admin, allowing auto-login for demo simplicity 
      if (role === 'patient' || role === 'admin') {
         const newUser: User = { id: Math.random().toString(), name, role };
         setUsers(prev => [...prev, newUser]);
         setCurrentUser(newUser);
      } else {
        // For doctors, we expect them to exist or register
        // But to keep the "Demo Login" working if they type a random name:
        alert("User not found. Please register first.");
      }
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
     setUsers(prev => [...prev, newUser]);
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
    setRequests(prev => [newRequest, ...prev]);
  };

  const acceptRequest = (requestId: string) => {
    if (!currentUser || currentUser.role !== 'doctor') return;
    setRequests(prev => prev.map(req => 
      req.id === requestId 
        ? { ...req, status: 'accepted', doctorId: currentUser.id, doctorName: currentUser.name } 
        : req
    ));
  };

  const submitReport = (requestId: string, report: string) => {
    setRequests(prev => prev.map(req => 
      req.id === requestId 
        ? { ...req, status: 'completed', report } 
        : req
    ));
  };

  const rateDoctor = (requestId: string, rating: number, comment?: string) => {
    const req = requests.find(r => r.id === requestId);
    if (!req || !req.doctorId) return;

    // Update request with rating
    setRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, rating, ratingComment: comment } : r
    ));

    // Update doctor stats
    setUsers(prev => prev.map(u => {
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
    setUsers(prev => prev.map(u => 
      u.id === doctorId ? { ...u, approved: true } : u
    ));
  };

  const rejectDoctor = (doctorId: string) => {
    setUsers(prev => prev.filter(u => u.id !== doctorId));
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
