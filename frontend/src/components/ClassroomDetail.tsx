import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { classroomApi, enrollmentApi } from "../api/client";
import type { Classroom, Student } from "../types";

interface ClassroomDetailProps {
  classroomId: number;
}

interface EnrolledStudent extends Student {
  enrollment_id: number;
  enrolled_at: string;
}

function ClassroomDetail({ classroomId }: ClassroomDetailProps) {
  const navigate = useNavigate();
  const [classroom, setClassroom] = useState<Classroom | null>(null);
  const [students, setStudents] = useState<EnrolledStudent[]>([]);
  const [unenrolledStudents, setUnenrolledStudents] = useState<Student[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    const classroomRes = await classroomApi.getStudents(classroomId);
    if (classroomRes.success && classroomRes.data) {
      setClassroom(classroomRes.data.classroom);
      setStudents(classroomRes.data.students as EnrolledStudent[]);
    } else {
      setError("Classroom not found");
      setLoading(false);
      return;
    }

    const unenrolledRes = await enrollmentApi.getUnenrolledStudents(classroomId);
    if (unenrolledRes.success && unenrolledRes.data) {
      setUnenrolledStudents(unenrolledRes.data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [classroomId]);

  const handleEnroll = async () => {
    if (!selectedStudentId) return;
    setError(null);
    setSuccess(null);

    const res = await enrollmentApi.create({
      student_id: selectedStudentId,
      classroom_id: classroomId,
    });

    if (res.success) {
      setSuccess("Student enrolled successfully!");
      setSelectedStudentId(0);
      fetchData();
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError(res.error || "Failed to enroll student");
    }
  };

  const handleUnenroll = async (enrollmentId: number) => {
    if (!window.confirm("Remove this student from the classroom?")) return;
    setError(null);

    const res = await enrollmentApi.delete(enrollmentId);
    if (res.success) {
      setSuccess("Student removed from classroom");
      fetchData();
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError(res.error || "Failed to remove student");
    }
  };

  const handleDeleteClassroom = async () => {
    if (!window.confirm(`Delete classroom "${classroom?.name}"? This will also remove all enrollments.`))
      return;

    const res = await classroomApi.delete(classroomId);
    if (res.success) {
      navigate("/classrooms");
    } else {
      setError(res.error || "Failed to delete classroom");
    }
  };

  if (loading) return <div className="loading">Loading classroom details...</div>;
  if (!classroom) return <div className="alert alert-error">Classroom not found</div>;

  return (
    <div>
      <Link to="/classrooms" className="back-link">
        ← Back to Classrooms
      </Link>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="detail-info">
        <div className="detail-header">
          <h2>{classroom.name}</h2>
          <button className="btn btn-danger" onClick={handleDeleteClassroom}>
            🗑 Delete Classroom
          </button>
        </div>
        <div className="info-grid">
          <div className="info-item">
            <label>Room Number</label>
            <span>{classroom.room_number}</span>
          </div>
          <div className="info-item">
            <label>Subject</label>
            <span>{classroom.subject}</span>
          </div>
          <div className="info-item">
            <label>Teacher</label>
            <span>{classroom.teacher_name}</span>
          </div>
          <div className="info-item">
            <label>Capacity</label>
            <span>
              {students.length}/{classroom.capacity}
            </span>
          </div>
          <div className="info-item">
            <label>Created</label>
            <span>{new Date(classroom.created_at).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <div className="enrollment-section">
        <h3>Enrolled Students ({students.length})</h3>

        <div className="enrollment-add-bar">
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(parseInt(e.target.value))}
          >
            <option value={0}>-- Select a student to enroll --</option>
            {unenrolledStudents.map((s) => (
              <option key={s.id} value={s.id}>
                {s.first_name} {s.last_name} ({s.email})
              </option>
            ))}
          </select>
          <button
            className="btn btn-success"
            onClick={handleEnroll}
            disabled={!selectedStudentId}
          >
            ➕ Enroll Student
          </button>
        </div>

        {students.length === 0 ? (
          <div className="empty-state">
            <p>No students enrolled yet</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Date of Birth</th>
                  <th>Enrolled At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>
                      <Link to={`/students/${student.id}`}>
                        {student.first_name} {student.last_name}
                      </Link>
                    </td>
                    <td>{student.email}</td>
                    <td>{student.date_of_birth}</td>
                    <td>{new Date(student.enrolled_at).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleUnenroll(student.enrollment_id)}
                      >
                        ✖ Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ClassroomDetail;