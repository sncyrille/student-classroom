import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { studentApi, classroomApi, enrollmentApi } from "../api/client";
import type { Student, Classroom } from "../types";

interface StudentDetailProps {
  studentId: number;
}

interface EnrolledClassroom extends Classroom {
  enrollment_id: number;
  enrolled_at: string;
}

function StudentDetail({ studentId }: StudentDetailProps) {
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [enrolledClassrooms, setEnrolledClassrooms] = useState<EnrolledClassroom[]>([]);
  const [allClassrooms, setAllClassrooms] = useState<Classroom[]>([]);
  const [selectedClassroomId, setSelectedClassroomId] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    const studentRes = await studentApi.getClassrooms(studentId);
    if (studentRes.success && studentRes.data) {
      setStudent(studentRes.data.student);
      setEnrolledClassrooms(studentRes.data.classrooms as EnrolledClassroom[]);
    } else {
      setError("Student not found");
      setLoading(false);
      return;
    }

    const classroomsRes = await classroomApi.getAll();
    if (classroomsRes.success && classroomsRes.data) {
      setAllClassrooms(classroomsRes.data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [studentId]);

  const enrolledIds = new Set(enrolledClassrooms.map((c) => c.id));
  const availableClassrooms = allClassrooms.filter((c) => !enrolledIds.has(c.id));

  const handleEnroll = async () => {
    if (!selectedClassroomId) return;
    setError(null);
    setSuccess(null);

    const res = await enrollmentApi.create({
      student_id: studentId,
      classroom_id: selectedClassroomId,
    });

    if (res.success) {
      setSuccess("Enrolled in classroom successfully!");
      setSelectedClassroomId(0);
      fetchData();
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError(res.error || "Failed to enroll");
    }
  };

  const handleUnenroll = async (enrollmentId: number) => {
    if (!window.confirm("Remove from this classroom?")) return;
    setError(null);

    const res = await enrollmentApi.delete(enrollmentId);
    if (res.success) {
      setSuccess("Removed from classroom");
      fetchData();
      setTimeout(() => setSuccess(null), 3000);
    } else {
      setError(res.error || "Failed to remove enrollment");
    }
  };

  const handleDeleteStudent = async () => {
    if (
      !window.confirm(
        `Delete student "${student?.first_name} ${student?.last_name}"? This will also remove all enrollments.`
      )
    )
      return;

    const res = await studentApi.delete(studentId);
    if (res.success) {
      navigate("/students");
    } else {
      setError(res.error || "Failed to delete student");
    }
  };

  if (loading) return <div className="loading">Loading student details...</div>;
  if (!student) return <div className="alert alert-error">Student not found</div>;

  return (
    <div>
      <Link to="/students" className="back-link">
        ← Back to Students
      </Link>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="detail-info">
        <div className="detail-header">
          <h2>
            {student.first_name} {student.last_name}
          </h2>
          <button className="btn btn-danger" onClick={handleDeleteStudent}>
            🗑 Delete Student
          </button>
        </div>
        <div className="info-grid">
          <div className="info-item">
            <label>Email</label>
            <span>{student.email}</span>
          </div>
          <div className="info-item">
            <label>Date of Birth</label>
            <span>{student.date_of_birth}</span>
          </div>
          <div className="info-item">
            <label>Enrolled In</label>
            <span>{enrolledClassrooms.length} classroom(s)</span>
          </div>
          <div className="info-item">
            <label>Created</label>
            <span>{new Date(student.created_at).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <div className="enrollment-section">
        <h3>Enrolled Classrooms ({enrolledClassrooms.length})</h3>

        <div className="enrollment-add-bar">
          <select
            value={selectedClassroomId}
            onChange={(e) => setSelectedClassroomId(parseInt(e.target.value))}
          >
            <option value={0}>-- Select a classroom to enroll in --</option>
            {availableClassrooms.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} - {c.subject} (Room: {c.room_number})
              </option>
            ))}
          </select>
          <button
            className="btn btn-success"
            onClick={handleEnroll}
            disabled={!selectedClassroomId}
          >
            ➕ Enroll in Classroom
          </button>
        </div>

        {enrolledClassrooms.length === 0 ? (
          <div className="empty-state">
            <p>Not enrolled in any classrooms yet</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Classroom</th>
                  <th>Subject</th>
                  <th>Room</th>
                  <th>Teacher</th>
                  <th>Enrolled At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {enrolledClassrooms.map((classroom) => (
                  <tr key={classroom.id}>
                    <td>{classroom.id}</td>
                    <td>
                      <Link to={`/classrooms/${classroom.id}`}>{classroom.name}</Link>
                    </td>
                    <td>{classroom.subject}</td>
                    <td>{classroom.room_number}</td>
                    <td>{classroom.teacher_name}</td>
                    <td>{new Date(classroom.enrolled_at).toLocaleDateString()}</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleUnenroll(classroom.enrollment_id)}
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

export default StudentDetail;