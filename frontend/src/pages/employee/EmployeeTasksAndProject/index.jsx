import React from 'react'
import EmployeeTasksAndProjects from '../../../components/employee/EmployeeProjectTasks/EmployeeTasksAndProjects';
import { useAuth } from "../../../contexts/useAuth";
  
const index = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <EmployeeTasksAndProjects user_data={user} />
    </div>
  )
}

export default index