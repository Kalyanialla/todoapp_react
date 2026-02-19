import React from 'react'


const Child = React.memo(({ handleClick }) => {
//   console.log("Child Rendered");

  return (
    <div>
      <h3>Child Component</h3>
      <button onClick={handleClick}>Increase Count</button>
    </div>
  );
});
