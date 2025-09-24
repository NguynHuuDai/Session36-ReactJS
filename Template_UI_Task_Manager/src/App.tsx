import React from "react";
import TaskList from "./components/TaskList";


const App: React.FC = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Danh sách công việc</h1>
      <TaskList />
    </div>
  );
};

export default App;
