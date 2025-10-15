import React from 'react'
import ProjectListTable from '../../../components/customer/Projects/ProjectListTable';
import { useAuth } from "../../../contexts/useAuth";

// Project Component (Main Page)
const Project = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      {/* <div className="min-h-[200px] rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-[630px] text-center">
          <h3 className="mb-4 font-semibold text-gray-800 text-xl dark:text-white/90 sm:text-2xl">
            Project Management
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 sm:text-base">
            Manage and track all your projects in one place
          </p>
        </div>
        
      </div> */}

      <ProjectListTable userId={user.id} />
    </div>
  );
};

export default Project;