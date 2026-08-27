import React from 'react';
import useMyErrorHandler from '../errorbounderycomponent/UseMyErrorHandler'; // Assuming the custom hook is in the same directory

function MyFunctionalComponent() {
  const handleError = useMyErrorHandler();

  const fetchData = async () => {
    try {
      // Simulate an API call that might throw an error
      const response = await fetch('https://api.example.com/data');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      console.log(data);
    } catch (error) {
      handleError(error); // Use the custom error handler
    }
  };

  const handleButtonClick = () => {
    try {
      // Simulate a synchronous error
      if (Math.random() > 0.5) {
        throw new Error('Synchronous error in button click');
      }
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <div>
      <h1>My Functional Component</h1>
      <button onClick={fetchData}>Fetch Data</button>
      <button onClick={handleButtonClick}>Trigger Synchronous Error</button>
    </div>
  );
}

export default MyFunctionalComponent;