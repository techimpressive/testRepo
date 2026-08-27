import './App.css';
import AddTwoNumbers from '../src/components/add-two-numbers';
import { ErrorBoundary } from 'react-error-boundary';
import ErrorFallback from '../src/errorbounderycomponent/ErrorFallback';
import MyFunctionalComponent from './components/MyFunctionalComponent';
function App() {
  return (
    <div>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
      <MyFunctionalComponent />
      </ErrorBoundary>
       <AddTwoNumbers/>
    </div>
  );
}

export default App;
