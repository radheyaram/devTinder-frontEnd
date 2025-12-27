import { io } from "socket.io-client";
import { BASE_URL } from "./constants";
const creteteScocketConnection = () => {
  return io(BASE_URL);
};
export default creteteScocketConnection;
