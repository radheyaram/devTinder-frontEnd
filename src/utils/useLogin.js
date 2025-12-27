import axios from "axios";
import { useDispatch } from "react-redux";
import { BASE_URL } from "./constants";
import { addUser } from "../store/userSlice";
import { useNavigate } from "react-router-dom";
import { clearUser } from "../store/userSlice";
const useLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchData = async (emailId, password) => {
    try {
      const response = await axios.post(
        BASE_URL + "/api/auth/login",
        { emailId, password },
        { withCredentials: true }
      );
      dispatch(addUser(response?.data?.data));
      navigate("/", { replace: true });
      return { success: true };
    } catch (err) {
      dispatch(clearUser());
      return {
        success: false,
        message: err.response?.data?.message || "Something went wrong",
      };
    }
  };
  return fetchData;
};

export default useLogin;
