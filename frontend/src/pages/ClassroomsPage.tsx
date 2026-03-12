import { useState, useEffect, useCallback } from "react";
import { classroomApi } from "../api/client";
import ClassroomList from "../components/ClassroomList";
import ClassroomForm from "../components/ClassroomForm";
import type { Classroom, ClassroomFormData } from "../types";

function ClassroomsPage() {
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingClassroom, setEditingClassroom] = useState<Classroom | null>(null);
  const [search, setSearch] = useState("");

  const fetchClassrooms = useCallback(async () => {
    setLoading(true);
    const res = await classroomApi.getAll(search || undefined);
    if (res.success && res.data) {
      setClassrooms(res.data);
    } else {
      setError(res.error || "Failed to fetch classrooms");
    }
    setLoading(false);
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchClassrooms();
    }, 300);
    return () => clearTimeout(timer);
  }, [fetchClassrooms]);

  const handleCreate = async (data: ClassroomFormData) => {
    setSaving(true);
    setError(null);
    const res = await classroomApi.create(data);
    if (res.success) {
      setSuccess("Classroom created successfully!");
      setShowForm(false);
      fetchClassrooms();
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError(res.error || "Failed to create classroom");
    }
    setSaving(false);
  };

  const handleUpdate = async (data: ClassroomFormData) => {
    if (!editingClassroom) return;
    setSaving(true);
    setError(null);
    const res = await classroomApi.update(editingClassroom.id, data);
    if (res.success) {
      setSuccess("Classroom updated successfully!");
      setEditingClassroom(null);
      setShowForm(false);
      fetchClassrooms();
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError(res.error || "Failed to update classroom");
    }
    setSaving(false);
  };

  const handleDelete = async (id: number) => {
    setError(null);
    const res = await classroomApi.delete(id);
    if (res.success) {
      setSuccess("Classroom deleted successfully!");
      fetchClassrooms();
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError(res.error || "Failed to delete classroom");
    }
  };

  const handleEdit = (classroom: Classroom) => {
    setEditingClassroom(classroom);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingClassroom(null);
  };

  return (
    <div>
      <div className="page-header">
        <h1>🏫 Classrooms</h1>
        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            ➕ Add Classroom
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm ? (
        <ClassroomForm
          classroom={editingClassroom}
          onSubmit={editingClassroom ? handleUpdate : handleCreate}
          onCancel={handleCancel}
          loading={saving}
        />
      ) : (
        <>
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search classrooms by name, subject, teacher, or room..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="loading">Loading classrooms...</div>
          ) : (
            <ClassroomList
              classrooms={classrooms}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </>
      )}
    </div>
  );
}

export default ClassroomsPage;