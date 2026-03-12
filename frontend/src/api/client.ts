import type {
  ApiResponse,
  Student,
  Classroom,
  Enrollment,
  StudentFormData,
  ClassroomFormData,
} from "../types";

const API_BASE = "http://localhost:3000/api";

async function request<T>(url: string, options?: RequestInit): Promise<ApiResponse<T>> {
  const response = await fetch(`${API_BASE}${url}`, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });
  return response.json();
}

// =============== STUDENTS ===============

export const studentApi = {
  getAll: (search?: string) => {
    const query = search ? `?search=${encodeURIComponent(search)}` : "";
    return request<Student[]>(`/students${query}`);
  },

  getById: (id: number) => {
    return request<Student>(`/students/${id}`);
  },

  getClassrooms: (id: number) => {
    return request<{ student: Student; classrooms: (Classroom & { enrollment_id: number; enrolled_at: string })[] }>(
      `/students/${id}/classrooms`
    );
  },

  create: (data: StudentFormData) => {
    return request<Student>("/students", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update: (id: number, data: StudentFormData) => {
    return request<Student>(`/students/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  patch: (id: number, data: Partial<StudentFormData>) => {
    return request<Student>(`/students/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  delete: (id: number) => {
    return request<void>(`/students/${id}`, {
      method: "DELETE",
    });
  },
};

// =============== CLASSROOMS ===============

export const classroomApi = {
  getAll: (search?: string) => {
    const query = search ? `?search=${encodeURIComponent(search)}` : "";
    return request<Classroom[]>(`/classrooms${query}`);
  },

  getById: (id: number) => {
    return request<Classroom>(`/classrooms/${id}`);
  },

  getStudents: (id: number) => {
    return request<{ classroom: Classroom; students: (Student & { enrollment_id: number; enrolled_at: string })[] }>(
      `/classrooms/${id}/students`
    );
  },

  create: (data: ClassroomFormData) => {
    return request<Classroom>("/classrooms", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update: (id: number, data: ClassroomFormData) => {
    return request<Classroom>(`/classrooms/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  patch: (id: number, data: Partial<ClassroomFormData>) => {
    return request<Classroom>(`/classrooms/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  delete: (id: number) => {
    return request<void>(`/classrooms/${id}`, {
      method: "DELETE",
    });
  },
};

// =============== ENROLLMENTS ===============

export const enrollmentApi = {
  getAll: (filters?: { student_id?: number; classroom_id?: number }) => {
    const params = new URLSearchParams();
    if (filters?.student_id) params.set("student_id", String(filters.student_id));
    if (filters?.classroom_id) params.set("classroom_id", String(filters.classroom_id));
    const query = params.toString() ? `?${params.toString()}` : "";
    return request<Enrollment[]>(`/enrollments${query}`);
  },

  getById: (id: number) => {
    return request<Enrollment>(`/enrollments/${id}`);
  },

  create: (data: { student_id: number; classroom_id: number }) => {
    return request<Enrollment>("/enrollments", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  update: (id: number, data: { student_id: number; classroom_id: number }) => {
    return request<Enrollment>(`/enrollments/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  },

  delete: (id: number) => {
    return request<void>(`/enrollments/${id}`, {
      method: "DELETE",
    });
  },

  deleteByStudentAndClassroom: (studentId: number, classroomId: number) => {
    return request<void>(`/enrollments/student/${studentId}/classroom/${classroomId}`, {
      method: "DELETE",
    });
  },

  bulkEnroll: (data: { student_ids: number[]; classroom_id: number }) => {
    return request<any[]>("/enrollments/bulk", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  getUnenrolledStudents: (classroomId: number) => {
    return request<Student[]>(`/enrollments/unenrolled-students/${classroomId}`);
  },
};