export interface User {
  id: string;
  name: string;
  email: string;
  role: 'employee' | 'admin';
  profileImage?: string;
}

export interface School {
  id: string;
  name: string;
  category: string;
  vendorType: string;
  state: string;
  city: string;
  address: string;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  schoolId: string;
  schoolName: string;
  punchIn: Date;
  punchOut?: Date;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  photo?: string;
  notes?: string;
  status: 'present' | 'absent' | 'late';
}

export interface AllowanceRecord {
  id: string;
  userId: string;
  date: Date;
  kilometers: number;
  hotelExpense: number;
  otherExpenses: number;
  totalAmount: number;
  bills: Bill[];
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: Date;
}

export interface Bill {
  id: string;
  amount: number;
  description: string;
  image: string;
  category: string;
}

export interface DailyReport {
  id: string;
  userId: string;
  date: Date;
  totalSchools: number;
  totalDistance: number;
  totalTime: number;
  attendanceRecords: AttendanceRecord[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
  error?: string;
}
