// src/components/NewTaskForm.tsx
import { useState } from "react";
import api from "../lib/api";
import { useTasks } from "../hooks/useTasks";

interface NewTaskFormProps {
  projectId: number;
}

export default function NewTaskForm({ projectId }: NewTaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { data: tasks, movetaskMutation } = useTasks(projectId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/tasks", { title, description, projectId });
      // Optionally, invalidate or refresh tasks
      movetaskMutation?.client?.invalidateQueries(["tasks", projectId]);
      setTitle("");
      setDescription("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 p-2 bg-gray-50 rounded">
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-1 mr-2 rounded"
        required
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-1 mr-2 rounded"
      />
      <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">
        Add Task
      </button>
    </form>
  );
}
