export interface Student {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  date_of_birth: string;
  created_at: string;
  updated_at: string;
}

export interface Classroom {
  id: number;
  name: string;
  room_number: string;
  subject: string;
  teacher_name: string;
  capacity: number;
  enrolled_count?: number;
  created_at: string;
  updated_at: string;
}

export interface Enrollment {
  id: number;
  student_id: number;
  classroom_id: number;
  enrolled_at: string;
  student_first_name?: string;
  student_last_name?: string;
  student_email?: string;
  classroom_name?: string;
  room_number?: string;
  subject?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface StudentFormData {
  first_name: string;
  last_name: string;
  email: string;
  date_of_birth: string;
}

export interface ClassroomFormData {
  name: string;
  room_number: string;
  subject: string;
  teacher_name: string;
  capacity: number;
}