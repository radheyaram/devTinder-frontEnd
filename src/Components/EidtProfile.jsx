import UserProfile from "./userProfile";
import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../store/userSlice";
const EidtProfile = ({ user }) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [age, setAge] = useState(user.age || "");
  const [gender, setGender] = useState(user.gender || "");
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [about, setAbout] = useState(user.about);
  const [showToast, setShowToast] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  if (!user) return;
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const response = await axios.patch(
        BASE_URL + "/api/user/profile/edit",
        { firstName, gender, about, photoUrl, age },
        { withCredentials: true }
      );
      console.log(response?.data?.data);
      dispatch(addUser(response?.data?.data));
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (err) {
      setError(err.response.data.message);
    }
  };
  return (
    <>
      <div className="flex gap-10 justify-center my-4">
        <form
          className="fieldset bg-base-300 border-base-300 rounded-box w-xs border mt-2 h-138 px-4 py-2"
          onSubmit={handleSubmit}
        >
          <h1 className="text-center text-lg">Edit Profile</h1>

          <label className="label">FirstName</label>
          <input
            type="text"
            className="input"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <label className="label">LastName</label>
          <input
            type="text"
            className="input"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <label className="label">Age</label>
          <input
            type="text"
            className="input"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <label className="label">Gender</label>
          <input
            type="text"
            className="input"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          />
          <label className="label">PhotoUrl</label>
          <input
            type="text"
            className="input"
            placeholder="PhotoUrl"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />
          <label className="label">About</label>
          <input
            type="text-area"
            className="input"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />
          {error && <h1 className="text-red-400 ">{error}</h1>}
          <button
            type="submit"
            className="btn btn-neutral text-black bg-blue-400 mt-4"
          >
            Save Profile
          </button>
        </form>
        <div>
          <UserProfile
            user={{ firstName, lastName, age, gender, photoUrl, about }}
            showActions={false}
          />
        </div>
      </div>
      {showToast && (
        <div className="toast toast-top toast-center">
          <div className="alert alert-info">
            <span>Profile saved successfuly</span>
          </div>
        </div>
      )}
    </>
  );
};

export default EidtProfile;
