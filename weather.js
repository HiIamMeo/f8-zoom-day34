const { useState } = React;

function WeatherApp(){
  const weatherData = {
    "hanoi":  { city: "Hà Nội",  temp: 28, weather: "Nắng",    humidity: 65, icon:"☀"  },
    "hcm":    { city: "TP.HCM",  temp: 32, weather: "Có mây",  humidity: 78, icon:"⛅" },
    "danang": { city: "Đà Nẵng", temp: 30, weather: "Mưa nhẹ", humidity: 82, icon:"🌧" }
  };

  const [key, setKey] = useState("hanoi");
  const [data, setData] = useState(weatherData[key]);

  const refresh = ()=>{
    const vary = n => Math.max(0, Math.round(n + (Math.random()*10 - 5))); // ±5
    setData(d => ({ ...d, temp: vary(d.temp), humidity: vary(d.humidity) }));
  };

  const onChange = (e)=>{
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

      <div style={{marginTop:14}}>
        <h3 style={{margin:'6px 0'}}>{data.city} {data.icon}</h3>
        <ul>
          <li>Nhiệt độ: {data.temp}°C</li>
          <li>Thời tiết: {data.weather}</li>
          <li>Độ ẩm: {data.humidity}%</li>
        </ul>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<WeatherApp />);
