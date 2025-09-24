import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useState, useRef } from "react";
import axios from "axios";
import type Task from "../types/task";

const API_URL = "http://localhost:8080/tasks";

interface TaskFormProps {
  onAdded: () => void;
  existingTasks: Task[];
}

const TaskForm: React.FC<TaskFormProps> = ({ onAdded, existingTasks }) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Tên công việc không được để trống");
      return;
    }

    if (
      existingTasks.some(
        (t) => t.taskName.toLowerCase() === title.toLowerCase()
      )
    ) {
      alert("Tên công việc đã tồn tại");
      return;
    }

    const newTask = {
      taskName: title,
      completed: false,
      priority,
    };

    await axios.post(API_URL, newTask);

    setTitle("");
    setPriority("medium");
    inputRef.current?.focus();
    onAdded();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 items-center bg-white p-4 rounded-2xl shadow-md mb-4"
    >
      <TextField
        inputRef={inputRef}
        label="Công việc mới"
        variant="outlined"
        size="small"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1"
      />
      <FormControl size="small" className="w-36">
        <InputLabel>Ưu tiên</InputLabel>
        <Select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as "low" | "medium" | "high")
          }
          label="Ưu tiên"
        >
          <MenuItem value="low">Thấp</MenuItem>
          <MenuItem value="medium">Trung bình</MenuItem>
          <MenuItem value="high">Cao</MenuItem>
        </Select>
      </FormControl>
      <Button type="submit" variant="contained" color="primary">
        Thêm
      </Button>
    </form>
  );
};

export default TaskForm;
