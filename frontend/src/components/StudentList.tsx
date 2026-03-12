import { Link } from "react-router-dom";
import type { Student } from "../types";

interface StudentListProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: number) => void;
}

function StudentList({ students, onEdit, onDelete }: StudentListProps) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students found</p>
        <p>Create your first student to get started!</p>
      </div>
    );
  }

  return (
    <div className="card-grid">
      {students.map((student) => (
        <div key={student.id} className="card">
          <h3>
            {student.first_name} {student.last_name}
          </h3>
          <p>📧 {student.email}</p>
          <p>🎂 {student.date_of_birth}</p>
          <p>
            <span className="badge badge-purple">ID: {student.id}</span>
          </p>
          <div className="card-actions">
            <Link to={`/students/${student.id}`} className="btn btn-secondary btn-sm">
              👁 View
            </Link>
            <button className="btn btn-primary btn-sm" onClick={() => onEdit(student)}>
              ✏️ Edit
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => {
                if (window.confirm(`Delete ${student.first_name} ${student.last_name}?`)) {
                  onDelete(student.id);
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

export default StudentList;