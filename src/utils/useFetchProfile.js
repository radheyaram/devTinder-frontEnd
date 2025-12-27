import axios from "axios";
import { useDispatch } from "react-redux";
import { BASE_URL } from "./constants";
import { addUser, clearUser } from "../store/userSlice";
import { useEffect } from "react";
import { useRef } from "react";
const useFetchProfile = () => {
  const dispatch = useDispatch();
  const called = useRef(false);
  const fetchProfile = async () => {
    try {
      const response = await axios.get(BASE_URL + "/api/user/profile/view", {
        withCredentials: true,
      });

      dispatch(addUser(response?.data?.data));
    } catch (err) {
      dispatch(clearUser());

      console.error("Profile fetch failed:", err);
    }
  };
  useEffect(() => {
    if (called.current) return;
    called.current = true;
    fetchProfile();
  }, [dispatch]);
  //   fetchProfile();
};
export default useFetchProfile;
