import EnrollmentManager from "../components/EnrollmentManager";

function EnrollmentsPage() {
  return (
    <div>
      <div className="page-header">
        <h1>📋 All Enrollments</h1>
      </div>
      <div className="alert alert-info">
        Tip: To enroll or unenroll students, visit a specific student or classroom detail page.
      </div>
      <EnrollmentManager />
    </div>
  );
}

export default EnrollmentsPage;