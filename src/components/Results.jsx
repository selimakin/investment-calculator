import { calculateInvestmentResults, formatter } from "../util/investment";

export default function Results({ input }) {
  const calculatedInvestment = calculateInvestmentResults(input);
  const initialInvestment =
    calculatedInvestment[0].valueEndOfYear -
    calculatedInvestment[0].interest -
    calculatedInvestment[0].annualInvestment;

  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {calculatedInvestment.map((investment, index) => {
          const totalInterest =
            investment.valueEndOfYear -
            investment.annualInvestment * investment.year -
            initialInvestment;
          const totalAmountInvested = investment.valueEndOfYear - totalInterest;

          return (
            <tr key={index}>
              <td>{investment.year}</td>
              <td>{formatter.format(investment.valueEndOfYear)}</td>
              <td>{formatter.format(investment.interest)}</td>
              <td>{formatter.format(totalInterest)}</td>
              <td>{formatter.format(totalAmountInvested)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
