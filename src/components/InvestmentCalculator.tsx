import { useState, useEffect } from 'react';
import '../App.css';

function InvestmentCalculator() {
  const [initialInvestment, setInitialInvestment] = useState('1000');
  const [monthlyInvestment, setMonthlyInvestment] = useState('100');
  const [annualRate, setAnnualRate] = useState('7');
  const [periodInMonths, setPeriodInMonths] = useState('120'); // 10 years
  
  const [totalValue, setTotalValue] = useState(0);
  const [totalInvested, setTotalInvested] = useState(0);
  const [totalReturn, setTotalReturn] = useState(0);

  useEffect(() => {
    const calculateFutureValue = () => {
      const P = parseFloat(initialInvestment) || 0;
      const M = parseFloat(monthlyInvestment) || 0;
      const r = (parseFloat(annualRate) || 0) / 100 / 12;
      const n = parseInt(periodInMonths, 10) || 0;

      const totalInvestedAmount = P + (M * n);
      let finalTotalValue = totalInvestedAmount;

      if (r > 0 && n > 0) {
        const fvInitial = P * Math.pow(1 + r, n);
        const fvMonthly = M * ((Math.pow(1 + r, n) - 1) / r);
        finalTotalValue = fvInitial + fvMonthly;
      } else if (n === 0) {
        finalTotalValue = P;
      }

      const totalReturnAmount = finalTotalValue - totalInvestedAmount;

      setTotalValue(finalTotalValue);
      setTotalInvested(totalInvestedAmount);
      setTotalReturn(totalReturnAmount);
    };

    calculateFutureValue();
  }, [initialInvestment, monthlyInvestment, annualRate, periodInMonths]);

  return (
      <div className="calculator">
        <h1>Calculateur de Valeur Future</h1>
        
        <div className="input-group">
          <label>Investissement Initial (USD)</label>
          <input type="number" value={initialInvestment} onChange={(e) => setInitialInvestment(e.target.value)} />
        </div>

        <div className="input-group">
          <label>Investissement Mensuel (USD)</label>
          <input type="number" value={monthlyInvestment} onChange={(e) => setMonthlyInvestment(e.target.value)} />
        </div>

        <div className="input-group">
          <label>Taux de Rendement Annuel (%)</label>
          <input type="number" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} />
        </div>

        <div className="input-group">
          <label>Période d'Investissement (en mois)</label>
          <input type="number" value={periodInMonths} onChange={(e) => setPeriodInMonths(e.target.value)} />
        </div>

        <div className="result">
          <div className="result-main">
            <h2>Valeur Totale Estimée</h2>
            <p className="main-value">{totalValue.toLocaleString('fr-FR', { style: 'currency', currency: 'USD' })}</p>
          </div>
          <div className="result-breakdown">
            <div className="result-item">
              <h3>Montant Total Investi</h3>
              <p>{totalInvested.toLocaleString('fr-FR', { style: 'currency', currency: 'USD' })}</p>
            </div>
            <div className="result-item">
              <h3>Retour sur Investissement</h3>
              <p className={totalReturn >= 0 ? 'positive' : 'negative'}>{totalReturn.toLocaleString('fr-FR', { style: 'currency', currency: 'USD' })}</p>
            </div>
          </div>
        </div>
      </div>
  );
}

export default InvestmentCalculator;
