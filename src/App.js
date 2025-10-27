import logo from './logo.svg';
import './App.css';
import HolaMundo from './components/HolaMundo';
import JulioComponent from './components/JulioComponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
       <HolaMundo /> 
       <JulioComponent />
      </header>
    </div>
  );
}

export default App;
