import React, { useEffect } from "react";
import { useGetUsersQuery } from "../Store/Slice/APISlice";
import { useSelector } from "react-redux";

const UsersList = ({onSelectUser}) => {
    const token = useSelector((state) => state.auth.jwtToken);
    const myUserId=useSelector((state)=>state.auth.userId);
  const { data, refetch,isLoading ,isError} = useGetUsersQuery(undefined, {
    skip: !token || !myUserId,   
  });
useEffect(() => {
    if (token && myUserId) {
      refetch();
    }
  }, [token, myUserId, refetch]);
  console.log('userslist',data)
  if (!token) return <p>Authenticating...</p>;
  if (isLoading) return <p>Loading Users...</p>;
  if (isError) return <p>Failed to load users</p>;
  const users=Array.isArray(data?.allusers)?data.allusers:[]
  return (
  <div>
    <h3>Users</h3>
    {users.map((user) => (
      <div
        key={user._id}
        className="user-item"
        onClick={() => onSelectUser(user)}
      >
        {user.name}
      </div>
    ))}
  </div>
);

};

export default UsersList;
