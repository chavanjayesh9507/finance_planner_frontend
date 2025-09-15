import React, { useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "./css/SipCalculator.css";

ChartJS.register(ArcElement, Tooltip, Legend);

const SipCalculator = () => {
  const [activeTab, setActiveTab] = useState("sip");
  const [monthlyInvestment, setMonthlyInvestment] = useState("");
  const [lumpsumInvestment, setLumpsumInvestment] = useState("");
  const [tenure, setTenure] = useState(10);
  const [rate, setRate] = useState(10);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setMonthlyInvestment("");
    setLumpsumInvestment("");
    setTenure(10);
    setRate(10);
  };

  const calculateSIP = () => {
    if (!monthlyInvestment || monthlyInvestment <= 0) return null;
    const r = rate / 100 / 12;
    const n = tenure * 12;
    const futureValue = monthlyInvestment * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const investedAmount = monthlyInvestment * n;
    const returns = futureValue - investedAmount;
    return { investedAmount, returns, futureValue };
  };

  const calculateLumpsum = () => {
    if (!lumpsumInvestment || lumpsumInvestment <= 0) return null;
    const r = rate / 100;
    const futureValue = lumpsumInvestment * Math.pow(1 + r, tenure);
    const investedAmount = lumpsumInvestment;
    const returns = futureValue - investedAmount;
    return { investedAmount, returns, futureValue };
  };

  const data =
    activeTab === "sip" ? calculateSIP() : calculateLumpsum();

  const pieData = {
    labels: ["Invested Amount", "Estimated Returns"],
    datasets: [
      {
        data: data ? [data.investedAmount, data.returns] : [0, 0],
        backgroundColor: ["#4caf50", "#2196f3"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="sip-container">
      <div className="sip-calculator-box">
        <h5>SIP Calculator</h5>
        <div className="tabs">
          <div
            className={`tab ${activeTab === "sip" ? "active" : ""}`}
            onClick={() => handleTabChange("sip")}
          >
            Monthly Investment
          </div>
          <div
            className={`tab ${activeTab === "lumpsum" ? "active" : ""}`}
            onClick={() => handleTabChange("lumpsum")}
          >
            Lumpsum Investment
          </div>
        </div>

        <div className="input-section">
          {activeTab === "sip" ? (
            <>
              <label>Monthly SIP Amount (₹)</label>
              <input
                type="number"
                value={monthlyInvestment}
                placeholder="Enter monthly investment"
                onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
              />
            </>
          ) : (
            <>
              <label>Lumpsum Investment Amount (₹)</label>
              <input
                type="number"
                value={lumpsumInvestment}
                placeholder="Enter lumpsum amount"
                onChange={(e) => setLumpsumInvestment(Number(e.target.value))}
              />
            </>
          )}

          <label>Investment Tenure: {tenure} years</label>
          <input
            type="range"
            min="1"
            max="30"
            value={tenure}
            onChange={(e) => setTenure(Number(e.target.value))}
          />

          <label>Expected Rate of Return: {rate}%</label>
          <input
            type="range"
            min="1"
            max="20"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="sip-results-box">
        <h3>Estimated Returns</h3>
        {data ? (
          <>
            <p>Invested Amount: ₹{data.investedAmount.toLocaleString("en-IN")}</p>
            <p>Returns: ₹{data.returns.toLocaleString("en-IN")}</p>
            <p>Total Value: ₹{data.futureValue.toLocaleString("en-IN")}</p>
            <div className="sip-chart">
              <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: false }} />
            </div>
          </>
        ) : (
          <p className="sip-note">Please enter investment amount to calculate returns.</p>
        )}
        <p className="sip-note">
          The SIP calculator helps estimate the potential growth of your investment over your chosen time frame.
        </p>
      </div>
    </div>
  );
};

export default SipCalculator;
