import { useState, useEffect } from "react";
import { enrollmentApi } from "../api/client";
import type { Enrollment } from "../types";

function EnrollmentManager() {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEnrollments = async () => {
    setLoading(true);
    const res = await enrollmentApi.getAll();
    if (res.success && res.data) {
      setEnrollments(res.data);
    } else {
      setError(res.error || "Failed to fetch enrollments");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Remove this enrollment?")) return;
    const res = await enrollmentApi.delete(id);
    if (res.success) {
      fetchEnrollments();
    } else {
      setError(res.error || "Failed to delete enrollment");
    }
  };

  if (loading) return <div className="loading">Loading enrollments...</div>;

  return (
    <div>
      {error && <div className="alert alert-error">{error}</div>}

      {enrollments.length === 0 ? (
        <div className="empty-state">
          <p>No enrollments yet</p>
          <p>Go to a classroom or student detail page to create enrollments.</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Email</th>
                <th>Classroom</th>
                <th>Subject</th>
                <th>Room</th>
                <th>Enrolled At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enrollment) => (
                <tr key={enrollment.id}>
                  <td>{enrollment.id}</td>
                  <td>
                    {enrollment.student_first_name} {enrollment.student_last_name}
                  </td>
                  <td>{enrollment.student_email}</td>
                  <td>{enrollment.classroom_name}</td>
                  <td>{enrollment.subject}</td>
                  <td>{enrollment.room_number}</td>
                  <td>{new Date(enrollment.enrolled_at).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(enrollment.id)}
                    >
                      🗑 Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default EnrollmentManager;