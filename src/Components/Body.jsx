import NavBar from "./NavBar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import useFeed from "../utils/useFeed";
import { useSelector } from "react-redux";
import { useEffect } from "react";
const Body = () => {
  const { user } = useSelector((state) => state.user);
  useFeed();
  const feed = useSelector((state) => state.feed);
  useEffect(() => {
    if (!user) return;
  }, [feed]);
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="pt-16 flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Body;
