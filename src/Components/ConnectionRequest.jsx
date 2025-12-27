import { useSelector, useDispatch } from "react-redux";
import { BASE_URL } from "../utils/constants";
import axios from "axios";
import { useEffect } from "react";
import { addRequest, clearRequest } from "../store/requestsSlice";
import useReviewRequests from "../utils/useReviewRequests";
const ConnectionRequest = () => {
  const dispatch = useDispatch();
  const requests = useSelector((store) => store.requests);
  const fetchConnectionRequests = async () => {
    try {
      const response = await axios.get(
        BASE_URL + "/api/user/connection/request/received",
        {
          withCredentials: true,
        }
      );
      dispatch(addRequest(response.data.data));
    } catch (err) {
      console.error(err);
    }
  };
  const { sendReviewRequests } = useReviewRequests();
  useEffect(() => {
    fetchConnectionRequests();
  }, []);
  const handleReview = async (status, _id) => {
    await sendReviewRequests(status, _id);
    dispatch(clearRequest(_id));
  };
  if (requests.length === 0) {
    return (
      <h1 className="text-center text-3xl p-4">No Request Connections 🙇</h1>
    );
  }

  return (
    requests && (
      <div>
        <h1 className="text-center m-4 text-bold text-3xl">
          Connections Requests
        </h1>

        {requests.map((req) => {
          const { firstName, lastName, age, gender, about, photoUrl } =
            req?.fromUserId || {};
          return (
            <div
              key={req._id}
              className="w-1/2 mx-auto flex justify-between  items-center border border-white m-2 rounded-lg"
            >
              <div className="my-4   gap-4 items-center flex">
                <img className="w-25 h-25 rounded-full" src={photoUrl} />
                <div className="">
                  <p>
                    {firstName.toUpperCase() + " " + lastName.toUpperCase()}
                  </p>
                  <p>{about}</p>
                  <p>{age + " , " + gender}</p>
                </div>
              </div>
              <div className="m-2 flex flex-wrap gap-4">
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    handleReview("accepted", req._id);
                  }}
                >
                  Accept
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    handleReview("rejected", req._id);
                  }}
                >
                  Reject
                </button>
              </div>
            </div>
          );
        })}
      </div>
    )
  );
};

export default ConnectionRequest;
