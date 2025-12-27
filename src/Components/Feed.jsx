import UserProfile from "./userProfile";
import { useSelector } from "react-redux";
const Feed = () => {
  const feed = useSelector((store) => store?.feed);
  if (!feed || feed.length === 0)
    return <h1 className="text-center text-3xl p-4">No Users Found 🙇</h1>;
  return <div>{feed && <UserProfile user={feed[0]} showActions={true} />}</div>;
};

export default Feed;
