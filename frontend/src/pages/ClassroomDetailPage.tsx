import { useParams } from "react-router-dom";
import ClassroomDetail from "../components/ClassroomDetail";

function ClassroomDetailPage() {
  const { id } = useParams<{ id: string }>();

  if (!id) return <div className="alert alert-error">Invalid classroom ID</div>;

  return <ClassroomDetail classroomId={parseInt(id)} />;
}

export default ClassroomDetailPage;