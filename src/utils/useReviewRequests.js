import axios from "axios";
import { BASE_URL } from "./constants";
const useReviewRequests = () => {
  const sendReviewRequests = async (status, _id) => {
    try {
      const respones = await axios.post(
        `${BASE_URL}/api/request/review/${status}/${_id}`,
        {},
        { withCredentials: true }
      );
      console.log(respones);
    } catch (err) {
      console.error(err);
    }
  };

  return { sendReviewRequests };
};
export default useReviewRequests;
