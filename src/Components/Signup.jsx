import axios from "axios";
import { useState } from "react";
import { BASE_URL } from "../utils/constants";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../store/userSlice";
const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.post(
        BASE_URL + "/api/auth/sigup",
        { firstName, lastName, emailId, password },
        { withCredentials: true }
      );
      console.log(response);
      dispatch(addUser(response?.data?.data));
      navigate("/profile", { replace: true });
    } catch (err) {
      console.error(err);
      setError(err.response.data.message);
    }
  };
  return (
    <div className="flex justify-center m-10">
      <form
        className="fieldset bg-base-300 border-base-300 rounded-box w-xs border p-4 "
        onSubmit={handleSubmit}
      >
        <h1 className="text-center text-red-400 text-2xl">Signup</h1>
        <label className="label">FirstName</label>
        <input
          type="text"
          className="input"
          placeholder="Firstname"
          value={firstName}
          onChange={(e) => {
            setFirstName(e.target.value);
          }}
        />

        <label className="label">LastName</label>
        <input
          type="text"
          className="input"
          placeholder="LastName"
          value={lastName}
          onChange={(e) => {
            setLastName(e.target.value);
          }}
        />
        <label className="label">Email</label>
        <input
          type="email"
          className="input"
          placeholder="Email"
          value={emailId}
          onChange={(e) => {
            setEmailId(e.target.value);
          }}
        />

        <label className="label">Password</label>
        <input
          type="password"
          className="input"
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
        {error && <h1 className="text-red-500 m-2 text-sm">Error:{error}</h1>}
        <button type="submit" className="btn btn-neutral bg-red-500 mt-4">
          SignUp
        </button>
      </form>
    </div>
  );
};
export default Signup;
