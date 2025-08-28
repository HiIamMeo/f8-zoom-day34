const { useState, useEffect } = React;

/* =========================
   Helpers
========================= */
const titleCase = (s = "") => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");
const truncate = (s = "", n = 100) => (s.length > n ? s.slice(0, n) + "…" : s);

/* =========================
  App shell: Tabs cho nhiều task
========================= */
function App() {
  const [tab, setTab] = useState("counter"); // counter | todo | profile | products | comments | weather

  return (
    <div className="container">
      <div className="tabs">
        <button
          className={`tab-btn ${tab === "counter" ? "active" : ""}`}
          onClick={() => setTab("counter")}
        >
          1. Counter
        </button>
        <button
          className={`tab-btn ${tab === "todo" ? "active" : ""}`}
          onClick={() => setTab("todo")}
        >
          2. Todo
        </button>
        <button
          className={`tab-btn ${tab === "profile" ? "active" : ""}`}
          onClick={() => setTab("profile")}
        >
          3. Profile
        </button>
        <button
          className={`tab-btn ${tab === "products" ? "active" : ""}`}
          onClick={() => setTab("products")}
        >
          4. Products
        </button>
        <button
          className={`tab-btn ${tab === "comments" ? "active" : ""}`}
          onClick={() => setTab("comments")}
        >
          5. Comments
        </button>
        <button
          className={`tab-btn ${tab === "weather" ? "active" : ""}`}
          onClick={() => setTab("weather")}
        >
          6. Weather
        </button>
      </div>

      {tab === "counter" && <CounterApp />}
      {tab === "todo" && <TodoApp />}
      {tab === "profile" && <ProfileApp />}
      {tab === "products" && <ProductsApp />}
      {tab === "comments" && <CommentsApp />}
      {tab === "weather" && <WeatherApp />}
    </div>
  );
}

/* =========================
  1) Counter (Cách 2: className theo điều kiện)
========================= */
function CounterApp() {
  const [count, setCount] = useState(0);
  const colorClass = count > 0 ? "positive" : count < 0 ? "negative" : "zero";
  const status = count > 0 ? "Dương" : count < 0 ? "Âm" : "Bằng không";

  return (
    <div className="card">
      <h1 className="title">1. Counter App</h1>
      <div className={`count ${colorClass}`}>{count}</div>
      <div className="status">
        Trạng thái: <strong>{status}</strong>
      </div>
      <div className="row">
        <button onClick={() => setCount((c) => c + 1)}>Tăng (+1)</button>
        <button onClick={() => setCount((c) => c - 1)}>Giảm (-1)</button>
        <button onClick={() => setCount(0)}>Reset (0)</button>
      </div>
    </div>
  );
}

/* =========================
  2) Todo List
========================= */
let uniqId = 0;
function TodoApp() {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState([]);

  const handleInputChange = (e) => setInputValue(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = inputValue.trim();
    if (text) {
      setTodos([...todos, { id: ++uniqId, text, completed: false }]);
      setInputValue("");
    }
  };

  const toggle = (id) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );

  const remove = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));

  const total = todos.length;
  const done = todos.filter((t) => t.completed).length;
  const left = total - done;

  return (
    <div className="card">
      <h1 className="title">2. Todo List App</h1>

      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Nhập task mới..."
        />
        <button type="submit">Thêm</button>
      </form>

      {total === 0 ? (
        <div className="empty">Chưa có task nào. Hãy thêm task đầu tiên!</div>
      ) : (
        <>
          <div className="kpi">
            Tổng: {total} task(s), Hoàn thành: {done} task(s), Còn lại: {left}{" "}
            task(s)
          </div>
          <div className="todo-list">
            {todos.map((t) => (
              <div key={t.id} className="todo-item">
                <div className="todo-left">
                  <input
                    type="checkbox"
                    checked={t.completed}
                    onChange={() => toggle(t.id)}
                  />
                  <span className={t.completed ? "line-through" : ""}>
                    {t.text}
                  </span>
                </div>
                <button onClick={() => remove(t.id)}>Xóa</button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* =========================
  3) Profile Card
========================= */
function ProfileApp() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((r) => r.json())
      .then((d) => setUser(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []); // gọi 1 lần khi mount

  if (loading)
    return (
      <div className="card">
        <p>Đang tải…</p>
      </div>
    );
  if (!user)
    return (
      <div className="card">
        <p>Lỗi tải dữ liệu.</p>
      </div>
    );

  const addr = user.address || {};
  return (
    <div className="card">
      <h1 className="title">3. Profile Card</h1>
      <div className="row" style={{ gap: 16 }}>
        <img
          className="avatar"
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
            user.name
          )}&background=random`}
          alt={user.name}
        />
        <div>
          <h3 style={{ margin: "6px 0" }}>{user.name}</h3>
          <div className="small">@{user.username}</div>
        </div>
      </div>
      <ul>
        <li>Email: {user.email}</li>
        <li>Phone: {user.phone}</li>
        <li>Website: {user.website}</li>
        <li>
          Address: {addr.street}, {addr.city}
        </li>
      </ul>
    </div>
  );
}

/* =========================
  4) Product List
========================= */
function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="row" style={{ justifyContent: "space-between" }}>
          <h3 style={{ margin: 0 }}>Chi tiết bài viết</h3>
          <button onClick={onClose}>Đóng</button>
        </div>
        <div style={{ marginTop: 10 }}>{children}</div>
      </div>
    </div>
  );
}

function ProductsApp() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
      .then((r) => r.json())
      .then((d) => setPosts(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="card">
        <p>Đang tải…</p>
      </div>
    );

  return (
    <div className="card">
      <h1 className="title">4. Product List</h1>

      <div className="grid">
        {posts.map((p) => (
          <div key={p.id} className="card">
            <div className="badge">ID: {p.id}</div>
            <h3>{titleCase(p.title)}</h3>
            <p className="small">{truncate(p.body, 100)}</p>
            <button onClick={() => setSelected(p)}>Xem chi tiết</button>
          </div>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <article>
            <h4 style={{ marginTop: 0 }}>{titleCase(selected.title)}</h4>
            <p style={{ whiteSpace: "pre-wrap" }}>{selected.body}</p>
          </article>
        )}
      </Modal>
    </div>
  );
}

/* =========================
  5) Comment System
========================= */
function CommentsApp() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", body: "" });

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/comments?postId=1")
      .then((r) => r.json())
      .then((d) => setItems(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    const { name, email, body } = form;
    if (!name.trim() || !email.trim() || !body.trim()) return;
    const fake = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      body: body.trim(),
      _timeLabel: "vừa xong",
    };
    setItems((prev) => [fake, ...prev]);
    setForm({ name: "", email: "", body: "" });
  };

  const timeFake = (idx) =>
    idx % 5 === 0
      ? "1 ngày trước"
      : idx % 3 === 0
      ? "2 giờ trước"
      : "30 phút trước";

  return (
    <div className="card">
      <h1 className="title">5. Comment System</h1>

      <form
        onSubmit={onSubmit}
        style={{ display: "grid", gap: 10, marginBottom: 12 }}
      >
        <input
          name="name"
          placeholder="Tên"
          value={form.name}
          onChange={onChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={onChange}
        />
        <textarea
          name="body"
          placeholder="Nội dung"
          rows="4"
          value={form.body}
          onChange={onChange}
          style={{
            padding: 10,
            border: "1px solid var(--border)",
            borderRadius: 10,
          }}
        />
        <button type="submit">Gửi</button>
      </form>

      {loading ? (
        <p>Đang tải…</p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {items.map((c, idx) => (
            <div key={c.id} className="card">
              <div className="row">
                <img
                  className="avatar"
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    c.name
                  )}&background=random`}
                  alt={c.name}
                />
                <div>
                  <strong>{c.name}</strong>
                  <div className="small">
                    {c.email} · {c._timeLabel || timeFake(idx)}
                  </div>
                </div>
              </div>
              <p style={{ whiteSpace: "pre-wrap" }}>{c.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================
  6) Weather App
========================= */
function WeatherApp() {
  const weatherData = {
    hanoi: {
      city: "Hà Nội",
      temp: 28,
      weather: "Nắng",
      humidity: 65,
      icon: "☀",
    },
    hcm: {
      city: "TP.HCM",
      temp: 32,
      weather: "Có mây",
      humidity: 78,
      icon: "⛅",
    },
    danang: {
      city: "Đà Nẵng",
      temp: 30,
      weather: "Mưa nhẹ",
      humidity: 82,
      icon: "🌧",
    },
  };

  const [key, setKey] = useState("hanoi");
  const [data, setData] = useState(weatherData[key]);

  const refresh = () => {
    const vary = (n) => Math.max(0, Math.round(n + (Math.random() * 10 - 5))); // ±5
    setData((d) => ({ ...d, temp: vary(d.temp), humidity: vary(d.humidity) }));
  };

  const onChange = (e) => {
    const k = e.target.value;
    setKey(k);
    setData(weatherData[k]);
  };

  return (
    <div className="card">
      <h1 className="title">6. Weather App</h1>

      <div className="row">
        <select value={key} onChange={onChange}>
          <option value="hanoi">Hà Nội</option>
          <option value="hcm">TP.HCM</option>
          <option value="danang">Đà Nẵng</option>
        </select>
        <button onClick={refresh}>Làm mới</button>
      </div>

      <div style={{ marginTop: 14 }}>
        <h3 style={{ margin: "6px 0" }}>
          {data.city} {data.icon}
        </h3>
        <ul>
          <li>Nhiệt độ: {data.temp}°C</li>
          <li>Thời tiết: {data.weather}</li>
          <li>Độ ẩm: {data.humidity}%</li>
        </ul>
      </div>
    </div>
  );
}

/* Mount */
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
