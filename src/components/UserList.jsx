const UserList = ({ users }) => {
  const activeUsers = users.filter(user => user.isActive);

  if (activeUsers.length === 0) return null;

  return (
    <div className="card-wrapper">
      <h3>Active Users</h3>
      <ul>
        {activeUsers.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;