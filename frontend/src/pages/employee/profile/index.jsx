import React from 'react'
import MainDetails from "../../../components/employee/EmployeeProfile/MainDetails";
import PersanalDetails from "../../../components/employee/EmployeeProfile/PersanalDetails";
import AccountDetails from "../../../components/employee/EmployeeProfile/AccountDetails";
import { useAuth } from "../../../contexts/useAuth";

const Profile = () => {
  const { user } = useAuth();
  //Minimuze size 350 width
  //dhanushka@tritcal.lk
  //mahesh@tritcal.lk
  //1234
  return (
    <>
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <div className="space-y-6">
          <MainDetails userId={user.id} />
          <PersanalDetails userId={user.id} />
          <AccountDetails userId={user.id} />
        </div>
      </div>
    </>
  );
}

export default Profile;