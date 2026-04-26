function Sidebar({ users, selectUser }) {
  return (
    <div style={{ width: "200px", borderRight: "1px solid black" }}>
      {users.map(u => (
        <div key={u._id} onClick={() => selectUser(u)}>
          {u.username}
        </div>
      ))}
    </div>
  );
}

export default Sidebar;