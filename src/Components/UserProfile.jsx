import useRemoveFeedUser from "../utils/useRemoveFeedUser";
const UserProfile = ({ user, showActions = true }) => {
  const { sendRequest } = useRemoveFeedUser();
  const handleSendReq = async (status, toUserId) => {
    console.log(status, toUserId);
    await sendRequest(status, toUserId);
  };
  return (
    user && (
      <div className="flex justify-center my-3">
        <div className="card bg-base-300 w-90 h-138 shadow-sm">
          <figure className="">
            <img
              className="w-90 h-106 object-cover"
              src={user.photoUrl}
              alt="photo"
            />
          </figure>
          <div className="card-body">
            <div className="card-title">
              <h1>{user.firstName.toUpperCase()}</h1>
              {user.lastName && <h1>{user.lastName.toUpperCase()}</h1>}
            </div>
            <p className="max-h-14 overflow-y-auto break-words">{user.about}</p>

            <span> {user.age + " ," + user.gender} </span>

            {showActions && (
              <div className="card-actions justify-center">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    handleSendReq("pass", user._id);
                  }}
                >
                  pass
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    handleSendReq("like", user._id);
                  }}
                >
                  like
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  );
};

export default UserProfile;
