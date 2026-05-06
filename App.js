import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  // Hàm tăng giảm có kiểm tra không âm
  const increase = (value) => {
    setCount(count + value);
  };

  const decrease = (value) => {
    if (count - value >= 0) {
      setCount(count - value);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter nâng cao</h1>
      <h2>{count}</h2>

      <button onClick={() => increase(1)}>+1</button>
      <button onClick={() => decrease(1)}>-1</button>

      <br /><br />

      <button onClick={() => increase(5)}>+5</button>
      <button onClick={() => decrease(5)}>-5</button>

      <br /><br />

      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;