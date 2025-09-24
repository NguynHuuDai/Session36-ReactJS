import React, { useEffect, useState } from "react";
import axios from "axios";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";
import type Task from "../types/task";
import {
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";

const API_URL = "http://localhost:8080/tasks";

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const [open, setOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await axios.get<Task[]>(API_URL);
      setTasks(res.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleToggle = async (id: number) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    setLoading(true);
    try {
      await axios.patch(`${API_URL}/${id}`, { completed: !task.completed });
      fetchTasks();
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (task: Task) => {
    setSelectedTask(task);
    setOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!selectedTask) return;
    setLoading(true);
    try {
      await axios.delete(`${API_URL}/${selectedTask.id}`);
      fetchTasks();
    } finally {
      setLoading(false);
      setOpen(false);
      setSelectedTask(null);
    }
  };

  const handleCancel = () => {
    setOpen(false);
    setSelectedTask(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center p-6">
        <CircularProgress />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">📋 Task Manager</h1>

      <TaskForm onAdded={fetchTasks} existingTasks={tasks} />

      <div className="flex gap-3 mb-4">
        <select className="border rounded p-2">
          <option>Tất cả</option>
          <option>Hoàn thành</option>
          <option>Chưa hoàn thành</option>
        </select>
        <select className="border rounded p-2">
          <option>Tất cả</option>
          <option>Thấp</option>
          <option>Trung bình</option>
          <option>Cao</option>
        </select>
        <input
          type="text"
          placeholder="Tìm kiếm"
          className="border rounded p-2 flex-1"
        />
      </div>

      {tasks.map((t) => (
        <TaskItem
          key={t.id}
          id={t.id}
          title={t.taskName}
          completed={t.completed}
          priority={t.priority as "low" | "medium" | "high"}
          onToggle={handleToggle}
          onDelete={() => handleDeleteClick(t)}
        />
      ))}

      <Dialog open={open} onClose={handleCancel}>
        <DialogTitle>Xác nhận</DialogTitle>
        <DialogContent>
          <Typography>
            Bạn có chắc chắn muốn xóa công việc <b>{selectedTask?.taskName}</b>{" "}
            không?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel}>Hủy</Button>
          <Button
            onClick={handleConfirmDelete}
            color="error"
            variant="contained"
          >
            Xóa
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default TaskList;
