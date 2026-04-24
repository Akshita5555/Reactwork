import React, { useState } from 'react';

const Userstate = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <h2>useState Counter App</h2>
      <h3>Number</h3>
      <button onClick={increment}>{count}</button>
      <button onClick={decrement}>{count}</button>
    </div>
  );
};

export default Userstate;