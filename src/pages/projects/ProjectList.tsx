import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getProjects, deleteProject } from "../../features/projects/projectApi";
import type { Project } from "../../features/projects/projectApi";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { Link, useNavigate } from "react-router-dom";

const ProjectList = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    data: projects,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await getProjects();
      return response.data;
    },
    select: (data) => {
      if (user?.role === "admin") return data;
      return data.filter((p) => p.userId === user?.id);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["projects"] });
      const previousProjects = queryClient.getQueryData<Project[]>([
        "projects",
      ]);
      queryClient.setQueryData<Project[]>(["projects"], (old) =>
        old ? old.filter((p) => p.id !== id) : [],
      );
      return { previousProjects };
    },
    onError: (err, id, context) => {
      if (context?.previousProjects) {
        queryClient.setQueryData(["projects"], context.previousProjects);
      }
      alert("Delete failed: " + err.message);
    },
  });

  if (isLoading) return <div>Loading projects...</div>;
  if (error)
    return <div>Error loading projects: {(error as Error).message}</div>;

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Projects</h2>
        <button onClick={() => navigate("/app/projects/new")}>
          Create Project
        </button>
      </div>
      <table border={1} style={{ width: "100%", marginTop: "1rem" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects?.map((p) => (
            <tr key={p.id}>
              <td>
                <Link to={`/app/projects/${p.id}`}>{p.name}</Link>
              </td>
              <td>{p.description}</td>
              <td>
                <button onClick={() => navigate(`/app/projects/${p.id}/edit`)}>
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm("Delete project?")) {
                      deleteMutation.mutate(p.id);
                    }
                  }}
                  disabled={deleteMutation.isPending}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProjectList;
