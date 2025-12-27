import { BASE_URL } from "./constants";
import axios from "axios";
import { useDispatch } from "react-redux";
import { clearUserFeed } from "../store/feedSlice";
const useRemoveFeedUser = () => {
  const dispatch = useDispatch();
  const sendRequest = async (status, toUserId) => {
    try {
      const response = await axios.post(
        `${BASE_URL}/api/request/send/${status}/${toUserId}`,
        {},
        { withCredentials: true }
      );
      console.log(response);
      dispatch(clearUserFeed(toUserId));
    } catch (err) {
      console.error(err);
    }
  };

  return { sendRequest };
};

export default useRemoveFeedUser;
