import { useErrorBoundary } from 'react-error-boundary';

function useMyErrorHandler() {
  const { showBoundary } = useErrorBoundary();

  const handleError = (error) => {
    // You can add custom logging or reporting here
    console.error('Caught error in functional component:', error);
    showBoundary(error); // This will trigger the nearest Error Boundary
  };

  return handleError;
}

export default useMyErrorHandler;