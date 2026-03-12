import { useState, useEffect, useCallback } from "react";
import { studentApi } from "../api/client";
import StudentList from "../components/StudentList";
import StudentForm from "../components/StudentForm";
import type { Student, StudentFormData } from "../types";

function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [search, setSearch] = useState("");

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    const res = await studentApi.getAll(search || undefined);
    if (res.success && res.data) {
      setStudents(res.data);
    } else {
      setError(res.error || "Failed to fetch students");
    }
    setLoading(false);
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStudents();
    }, 300);
    return () => clearTimeout(timer);
  }, [fetchStudents]);

  const handleCreate = async (data: StudentFormData) => {
    setSaving(true);
    setError(null);
    const res = await studentApi.create(data);
    if (res.success) {
      setSuccess("Student created successfully!");
      setShowForm(false);
      fetchStudents();
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError(res.error || "Failed to create student");
    }
    setSaving(false);
  };

  const handleUpdate = async (data: StudentFormData) => {
    if (!editingStudent) return;
    setSaving(true);
    setError(null);
    const res = await studentApi.update(editingStudent.id, data);
    if (res.success) {
      setSuccess("Student updated successfully!");
      setEditingStudent(null);
      setShowForm(false);
      fetchStudents();
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError(res.error || "Failed to update student");
    }
    setSaving(false);
  };

  const handleDelete = async (id: number) => {
    setError(null);
    const res = await studentApi.delete(id);
    if (res.success) {
      setSuccess("Student deleted successfully!");
      fetchStudents();
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError(res.error || "Failed to delete student");
    }
  };

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  return (
    <div>
      <div className="page-header">
        <h1>👨‍🎓 Students</h1>
        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            ➕ Add Student
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm ? (
        <StudentForm
          student={editingStudent}
          onSubmit={editingStudent ? handleUpdate : handleCreate}
          onCancel={handleCancel}
          loading={saving}
        />
      ) : (
        <>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search students by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="loading">Loading students...</div>
          ) : (
            <StudentList
              students={students}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </>
      )}
    </div>
  );
}

export default StudentsPage;