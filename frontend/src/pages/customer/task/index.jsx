import React from 'react'
import TaskPage from '../../../components/customer/tasks/TaskPage';
import { useAuth } from "../../../contexts/useAuth";

const Task = () => {
  const { user } = useAuth();

  return (
    <div>
      <TaskPage userId={user.id} />
    </div>
  );
};

export default Task;
