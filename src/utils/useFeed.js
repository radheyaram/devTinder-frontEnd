import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { BASE_URL } from "./constants";
import axios from "axios";
import { setFeed } from "../store/feedSlice";
const useFeed = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);
  const fetchData = async () => {
    try {
      const response = await axios.get(BASE_URL + "/api/users/feed", {
        withCredentials: true,
      });

      dispatch(setFeed(response?.data?.data));
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    if (!user || !user._id) return;
    fetchData();
  }, []);
};
export default useFeed;
