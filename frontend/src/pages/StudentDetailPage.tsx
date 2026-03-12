import { useParams } from "react-router-dom";
import StudentDetail from "../components/StudentDetail";

function StudentDetailPage() {
  const { id } = useParams<{ id: string }>();

  if (!id) return <div className="alert alert-error">Invalid student ID</div>;

  return <StudentDetail studentId={parseInt(id)} />;
}

export default StudentDetailPage;