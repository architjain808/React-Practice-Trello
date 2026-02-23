import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createProject,
  updateProject,
  getProjectById,
} from "../../features/projects/projectApi";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { useEffect } from "react";

interface FormData {
  name: string;
  description: string;
}

const ProjectForm = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useSelector((state: RootState) => state.auth);
  const isEdit = !!projectId;

  const { register, handleSubmit, setValue } = useForm<FormData>();

  const { data: project, isLoading: isFetching } = useQuery({
    queryKey: ["project", projectId],
    queryFn: async () => {
      const response = await getProjectById(projectId!);
      return response.data;
    },
    enabled: isEdit,
  });

  useEffect(() => {
    if (project) {
      setValue("name", project.name);
      setValue("description", project.description);
    }
  }, [project, setValue]);

  const mutation = useMutation({
    mutationFn: (data: FormData) => {
      if (isEdit) {
        return updateProject(projectId, data);
      } else {
        return createProject({ ...data, userId: user?.id || "" });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      if (isEdit) {
        queryClient.invalidateQueries({ queryKey: ["project", projectId] });
      }
      navigate("/app/projects");
    },
    onError: (err) => {
      alert("Registration failed: " + err.message);
    },
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
  };

  if (isEdit && isFetching) return <div>Loading project details...</div>;

  return (
    <div>
      <h2>{isEdit ? "Edit Project" : "Create Project"}</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          maxWidth: "400px",
        }}
      >
        <div>
          <label>Name</label>
          <br />
          <input
            {...register("name", { required: true })}
            style={{ width: "100%" }}
          />
        </div>
        <div>
          <label>Description</label>
          <br />
          <textarea
            {...register("description")}
            style={{ width: "100%", height: "100px" }}
          />
        </div>
        <div style={{ display: "flex", gap: "1rem" }}>
          <button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Saving..." : isEdit ? "Update" : "Create"}
          </button>
          <button type="button" onClick={() => navigate("/app/projects")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectForm;
