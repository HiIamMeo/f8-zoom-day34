const { useState, useEffect } = React;

function ProfileApp(){
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then(r=>r.json())
      .then(setUser)
      .catch(()=>{})
      .finally(()=>setLoading(false));
  }, []); // gọi 1 lần

  if(loading) return <div className="card"><p>Đang tải…</p></div>;
  if(!user)    return <div className="card"><p>Lỗi tải dữ liệu.</p></div>;

  const addr = user.address || {};
  return (
    <div className="card">
      <h1 className="title">3. Profile Card</h1>
      <div className="row" style={{gap:16}}>
        <img className="avatar" src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`} alt={user.name}/>
        <div>
          <h3 style={{margin:'6px 0'}}>{user.name}</h3>
          <div className="small">@{user.username}</div>
        </div>
      </div>
      <ul>
        <li>Email: {user.email}</li>
        <li>Phone: {user.phone}</li>
        <li>Website: {user.website}</li>
        <li>Address: {addr.street}, {addr.city}</li>
      </ul>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ProfileApp />);
