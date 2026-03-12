import { Link } from "react-router-dom";
import type { Classroom } from "../types";

interface ClassroomListProps {
  classrooms: Classroom[];
  onEdit: (classroom: Classroom) => void;
  onDelete: (id: number) => void;
}

function ClassroomList({ classrooms, onEdit, onDelete }: ClassroomListProps) {
  if (classrooms.length === 0) {
    return (
      <div className="empty-state">
        <p>No classrooms found</p>
        <p>Create your first classroom to get started!</p>
      </div>
    );
  }

  return (
    <div className="card-grid">
      {classrooms.map((classroom) => (
        <div key={classroom.id} className="card">
          <h3>{classroom.name}</h3>
          <p>🏫 Room: {classroom.room_number}</p>
          <p>📖 Subject: {classroom.subject}</p>
          <p>👨‍🏫 Teacher: {classroom.teacher_name}</p>
          <p>
            <span className="badge badge-blue">
              👥 {classroom.enrolled_count ?? 0}/{classroom.capacity}
            </span>
          </p>
          <div className="card-actions">
            <Link to={`/classrooms/${classroom.id}`} className="btn btn-secondary btn-sm">
              👁 View
            </Link>
            <button className="btn btn-primary btn-sm" onClick={() => onEdit(classroom)}>
              ✏️ Edit
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => {
                if (window.confirm(`Delete classroom "${classroom.name}"?`)) {
                  onDelete(classroom.id);
                }
              }}
            >
              🗑 Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ClassroomList;