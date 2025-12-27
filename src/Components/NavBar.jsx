import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "../store/userSlice";
import { clearFeed } from "../store/feedSlice";
const NavBar = () => {
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user.user);
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      await axios.post(
        BASE_URL + "/api/auth/logout",
        {},
        { withCredentials: true }
      );
      dispatch(clearUser());
      dispatch(clearFeed());
      navigate("/login", { replace: true });
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="fixed top-0 left-0 w-full h-16 bg-white shadow z-50 ">
      <div className="navbar bg-base-300 shadow-sm">
        <div className="flex-1">
          <Link to={"/"} className="btn btn-ghost text-xl">
            DevTinder⭐
          </Link>
        </div>
        {user._id && (
          <div className="flex gap-2 mx-5 items-center">
            <h1 className="mr-3">WElCOME, {user.firstName.toUpperCase()}</h1>
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-10 rounded-full">
                  <img
                    alt="Tailwind CSS Navbar component"
                    src={user.photoUrl}
                  />
                </div>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-300 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                <li>
                  <Link to={"/profile"} className="justify-between">
                    Profile
                    <span className="badge">New</span>
                  </Link>
                </li>
                <li>
                  <Link to={"/connections"}>Connections</Link>
                </li>
                <li>
                  <Link to={"/requests"}>Requests</Link>
                </li>
                <li>
                  <Link onClick={handleLogout}>Logout</Link>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBar;
