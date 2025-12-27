import Body from "./Components/Body";
import Login from "./Components/Login";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Profile from "./Components/Profile";
import ProtectedRoute from "./Components/ProtectedRoute";
import Feed from "./Components/Feed";
import useFetchProfile from "./utils/useFetchProfile";
import Connections from "./Components/Connections";
import ConnectionRequest from "./Components/ConnectionRequest";
import { useSelector } from "react-redux";
import Signup from "./Components/Signup";
import Chat from "./Components/Chat";
function App() {
  useFetchProfile();
  const { loading } = useSelector((store) => store.user);

  if (loading) {
    return <h1>Loading...</h1>;
  }
  return (
    <>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Body />}>
              <Route index element={<Feed />} />
              <Route path="profile" element={<Profile />} />
              <Route path="connections" element={<Connections />} />
              <Route path="requests" element={<ConnectionRequest />} />
              <Route path="chat/:targetUserId" element={<Chat />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
