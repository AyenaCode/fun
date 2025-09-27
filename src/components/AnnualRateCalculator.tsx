import { useState, useEffect } from 'react';
import '../App.css';

function AnnualRateCalculator() {
  const [grossReturn, setGrossReturn] = useState('50');
  const [period, setPeriod] = useState('2');
  const [periodUnit, setPeriodUnit] = useState('years');
  const [annualRate, setAnnualRate] = useState(0);

  useEffect(() => {
    const calculateAnnualRate = () => {
      const GR = parseFloat(grossReturn) || 0;
      const P = parseFloat(period) || 0;

      if (P === 0) {
        setAnnualRate(0);
        return;
      }

      const periodInYears = periodUnit === 'years' ? P : P / 12;
      
      if (periodInYears === 0) {
        setAnnualRate(0);
        return;
      }

      const totalGrowth = 1 + GR / 100;
      const annualGrowthFactor = Math.pow(totalGrowth, 1 / periodInYears);
      const calculatedAnnualRate = (annualGrowthFactor - 1) * 100;

      setAnnualRate(calculatedAnnualRate);
    };

    calculateAnnualRate();
  }, [grossReturn, period, periodUnit]);

  return (
    <div className="calculator">
      <h1>Calculateur de Taux Annuel</h1>

      <div className="input-group">
        <label>Rendement Brut (%)</label>
        <input type="number" value={grossReturn} onChange={(e) => setGrossReturn(e.target.value)} />
      </div>

      <div className="input-group">
        <label>Période</label>
        <div className="period-input">
          <input type="number" value={period} onChange={(e) => setPeriod(e.target.value)} />
          <select value={periodUnit} onChange={(e) => setPeriodUnit(e.target.value)}>
            <option value="years">Années</option>
            <option value="months">Mois</option>
          </select>
        </div>
      </div>

      <div className="result">
        <div className="result-main">
          <h2>Taux de Rendement Annuel Equivalent</h2>
          <p className="main-value">{annualRate.toFixed(2)} %</p>
        </div>
      </div>
    </div>
  );
}

export default AnnualRateCalculator;
