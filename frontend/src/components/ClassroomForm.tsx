import { useState, useEffect } from "react";
import type { Classroom, ClassroomFormData } from "../types";

interface ClassroomFormProps {
  classroom?: Classroom | null;
  onSubmit: (data: ClassroomFormData) => void;
  onCancel: () => void;
  loading?: boolean;
}

function ClassroomForm({ classroom, onSubmit, onCancel, loading }: ClassroomFormProps) {
  const [formData, setFormData] = useState<ClassroomFormData>({
    name: "",
    room_number: "",
    subject: "",
    teacher_name: "",
    capacity: 30,
  });

  useEffect(() => {
    if (classroom) {
      setFormData({
        name: classroom.name,
        room_number: classroom.room_number,
        subject: classroom.subject,
        teacher_name: classroom.teacher_name,
        capacity: classroom.capacity,
      });
    }
  }, [classroom]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>{classroom ? "Edit Classroom" : "Add New Classroom"}</h2>
      <div className="form-group">
        <label>Classroom Name</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          placeholder="e.g., Mathematics 101"
        />
      </div>
      <div className="form-group">
        <label>Room Number</label>
        <input
          type="text"
          value={formData.room_number}
          onChange={(e) => setFormData({ ...formData, room_number: e.target.value })}
          required
          placeholder="e.g., A-201"
        />
      </div>
      <div className="form-group">
        <label>Subject</label>
        <input
          type="text"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          required
          placeholder="e.g., Mathematics"
        />
      </div>
      <div className="form-group">
        <label>Teacher Name</label>
        <input
          type="text"
          value={formData.teacher_name}
          onChange={(e) => setFormData({ ...formData, teacher_name: e.target.value })}
          required
          placeholder="e.g., Dr. Smith"
        />
      </div>
      <div className="form-group">
        <label>Capacity</label>
        <input
          type="number"
          value={formData.capacity}
          onChange={(e) =>
            setFormData({ ...formData, capacity: parseInt(e.target.value) || 30 })
          }
          required
          min={1}
          max={500}
        />
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Saving..." : classroom ? "Update Classroom" : "Create Classroom"}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ClassroomForm;