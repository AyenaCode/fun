import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import InvestmentCalculator from './components/InvestmentCalculator';
import AnnualRateCalculator from './components/AnnualRateCalculator';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navigation />
      <main className="content">
        <Routes>
          <Route path="/" element={<InvestmentCalculator />} />
          <Route path="/annual-rate" element={<AnnualRateCalculator />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;