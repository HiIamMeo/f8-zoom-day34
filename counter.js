const { useState } = React;

function CounterApp(){
  const [count, setCount] = useState(0);
  const colorClass = count > 0 ? 'positive' : count < 0 ? 'negative' : 'zero';
  const status = count > 0 ? 'Dương' : count < 0 ? 'Âm' : 'Bằng không';

  return (
    <div className="card">
      <h1 className="title">1. Counter App</h1>
      <div className={`count ${colorClass}`}>{count}</div>
      <div className="status">Trạng thái: <strong>{status}</strong></div>
      <div className="row">
        <button onClick={()=>setCount(c=>c+1)}>Tăng (+1)</button>
        <button onClick={()=>setCount(c=>c-1)}>Giảm (-1)</button>
        <button onClick={()=>setCount(0)}>Reset (0)</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<CounterApp />);
