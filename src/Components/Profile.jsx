import EidtProfile from "./EidtProfile";
import { useSelector } from "react-redux";
const Profile = () => {
  const user = useSelector((store) => store?.user.user);
  return (
    user && (
      <div>
        <EidtProfile user={user} />
      </div>
    )
  );
};

export default Profile;
