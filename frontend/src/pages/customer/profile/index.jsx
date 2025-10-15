import MainDetails from "../../../components/Customer/userProfile/MainDetails";
import PersanalDetails from "../../../components/Customer/userProfile/PersanalDetails";
import AccountDetails from "../../../components/customer/userProfile/AccountDetails";
import { useAuth } from "../../../contexts/useAuth";

const ProfileOverview = () => {
  const { user } = useAuth();
  //Minimuze size 350 width
  //dhanushka0123mahesh@gmail.com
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
};

export default ProfileOverview;
