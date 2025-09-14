// src/pages/DashboardPage.tsx
import { useSocket } from "../lib/socket";
import Board from "../components/Board";
import NewTaskForm from "../components/NewTaskForm";

export default function DashboardPage() {
  useSocket(); // listen for real-time updates

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <NewTaskForm projectId={1} /> {/* Hardcoded projectId for now */}
      <Board projectId={1} />
    </div>
  );
}
