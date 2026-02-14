import type {
  CreateTaskResponse,
  DeleteTaskResponse,
  EditTaskResponse,
  ListTaskResponse,
  Task,
} from "@/types/task";
import http from "@/utils/http";

export const listTaskService = async (
  page: number = 1,
  limit: number = 10,
): Promise<ListTaskResponse> => {
  const { data } = await http.get<ListTaskResponse>("/task", {
    params: { page, limit },
  });
  return data;
};

export const createTaskService = async (task: Task): Promise<boolean> => {
  const { data } = await http.post<CreateTaskResponse>("/task", {
    title: task.title,
    desc: task.desc,
    label: task.label,
  });
  return data.success;
};

export const editTaskService = async (task: Task): Promise<boolean> => {
  const { data } = await http.put<EditTaskResponse>(`/task/${task.id}`, {
    title: task.title,
    desc: task.desc,
    label: task.label
  })
  return data.success
}

export const deleteTaskService = async (id: string): Promise<boolean> => {
  const { data } = await http.delete<DeleteTaskResponse>(`/task/${id}`);
  return data.success;
};
