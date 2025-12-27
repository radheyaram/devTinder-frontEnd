import axios from "axios";
import { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../store/connectionsSlice";
import { Link } from "react-router-dom";
const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections);
  const fetchConnection = async () => {
    try {
      const response = await axios.get(BASE_URL + "/api/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnection(response.data.data));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchConnection();
  }, []);
  if (connections.length === 0) {
    return <h1 className="text-center text-3xl p-4">No Connections 🙇</h1>;
  }

  return (
    connections && (
      <div>
        <h1 className="text-center m-4 text-bold text-3xl">Connections</h1>
        {connections.map((connection) => (
          <div
            key={connection._id}
            className="w-[50vw] mx-auto flex items-center border border-white m-2 rounded-lg"
          >
            <div className="m-4 ">
              <img
                className="w-20 h-20 rounded-full"
                src={connection.photoUrl}
              />
            </div>
            <div className="">
              <p>{connection.firstName.toUpperCase()}</p>
              <p>{connection.about}</p>
              <p>{connection.age + "," + connection.gender}</p>
            </div>
            <div className="ml-auto mr-8">
              <Link to={"/chat/" + connection._id}>
                <button className="btn btn-secondary">Chat</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    )
  );
};

export default Connections;
