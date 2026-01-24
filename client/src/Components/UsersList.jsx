import React from "react";
import { useGetUsersQuery } from "../Store/Slice/APISlice";
import { useSelector } from "react-redux";

const UsersList = ({onSelectUser}) => {
    const token = useSelector((state) => state.auth.jwtToken);
  const { data, isLoading ,isError} = useGetUsersQuery(undefined, {
    skip: !token, 
  });
  console.log('userslist',data)
  if (!token) return <p>Authenticating...</p>;
  if (isLoading) return <p>Loading Users...</p>;
  if (isError) return <p>Failed to load users</p>;
  
  return (
  <div>
    <h3>Users</h3>
    {data.allusers.map((user) => (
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
