import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProjectById } from "../../features/projects/projectApi";

const ProjectDetail = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const {
    data: project,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["project", projectId],
    queryFn: async () => {
      if (!projectId) throw new Error("No project ID");
      const response = await getProjectById(projectId);
      return response.data;
    },
    enabled: !!projectId,
  });

  if (isLoading) return <div>Loading project...</div>;
  if (error) return <div>Error: {(error as Error).message}</div>;
  if (!project) return <div>Project not found</div>;

  return (
    <div>
      <button onClick={() => navigate("/app/projects")}>Back to List</button>
      <button onClick={() => navigate(`/app/projects/${projectId}/tasks`)}>
        View Tasks Board
      </button>
      <h2>{project.name}</h2>
      <p>{project.description}</p>
      <p>
        <strong>Owner ID:</strong> {project.userId}
      </p>
    </div>
  );
};

export default ProjectDetail;
