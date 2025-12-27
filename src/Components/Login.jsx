import { useState } from "react";
import useLogin from "../utils/useLogin";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
const Login = () => {
  const [loginFiels, setLoginFileds] = useState({
    emailId: "",
    password: "",
  });
  const [error, setError] = useState("");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginFileds((pre) => {
      return { ...pre, [name]: value };
    });
  };
  const login = useLogin();
  const { user, loading } = useSelector((store) => store.user);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(loginFiels.emailId, loginFiels.password);
    if (!res.success) {
      return setError(res.message);
    }
  };
  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (user) {
    return <Navigate to="/" replace />;
  }
  return (
    <div className="text-center flex justify-center items-center h-screen">
      <form
        className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 "
        onSubmit={handleSubmit}
      >
        <h1>Login</h1>

        <label className="label">Email</label>
        <input
          value={loginFiels.emailId}
          type="email"
          className="input"
          name="emailId"
          placeholder="Email"
          onChange={(e) => {
            handleChange(e);
          }}
        />

        <label className="label">Password</label>
        <input
          type="password"
          className="input"
          name="password"
          onChange={(e) => {
            handleChange(e);
          }}
          value={loginFiels.password}
          placeholder="Password"
        />
        {error && <h1 className="text-red-500 m-2 text-sm">Error:{error}</h1>}
        <button type="submit" className="btn bg-red-500 mt-4">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
