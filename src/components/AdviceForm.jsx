import React, { useState } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f50'];

const AdviceForm = () => {
    const [income, setIncome] = useState('');
    const [expenses, setExpenses] = useState('');
    const [age, setAge] = useState('');
    const [risk, setRisk] = useState('moderate');
    const [chartData, setChartData] = useState([]);
    const [advice, setAdvice] = useState('');
    const [error, setError] = useState('');
    const [summary, setSummary] = useState(null);
    const [emergencyFund, setEmergencyFund] = useState('');
    const [debtToIncome, setDebtToIncome] = useState('');
    const [sipRecommendations, setSipRecommendations] = useState([]);

    const getAdvice = async () => {
        try {
            setError('');
            const response = await axios.get("http://localhost:8000/advice", {
                params: { income, expenses, age, risk }
            });

            const {
                ai_portfolio_advice,
                emergency_fund_recommendation,
                debt_to_income_ratio,
                sip_recommendation
            } = response.data.advice;

            setChartData(ai_portfolio_advice?.portfolio || []);
            setAdvice(ai_portfolio_advice?.explanation || '');
            setEmergencyFund(emergency_fund_recommendation || '');
            setDebtToIncome(debt_to_income_ratio || '');
            setSipRecommendations(sip_recommendation || []);
        } catch (err) {
            console.error('Error fetching advice:', err);
            setError('Something went wrong while fetching advice.');
        }
    };


    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6 text-center">💡 Get Investment Advice</h1>

            {/* Input Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                    type="number"
                    placeholder="Monthly Income"
                    value={income}
                    onChange={(e) => setIncome(e.target.value)}
                    className="border p-2 rounded"
                />
                <input
                    type="number"
                    placeholder="Monthly Expenses"
                    value={expenses}
                    onChange={(e) => setExpenses(e.target.value)}
                    className="border p-2 rounded"
                />
                <input
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="border p-2 rounded"
                />
                <select
                    value={risk}
                    onChange={(e) => setRisk(e.target.value)}
                    className="border p-2 rounded"
                >
                    <option value="low">Low Risk</option>
                    <option value="moderate">Moderate Risk</option>
                    <option value="high">High Risk</option>
                </select>
            </div>

            <button
                onClick={getAdvice}
                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
                Get Advice
            </button>

            {/* Error */}
            {error && (
                <p className="text-red-500 mt-4 text-center font-semibold">{error}</p>
            )}

            {/* Output Section */}
            {!error && advice && chartData.length > 0 && (
                <div className="mt-6 space-y-6">

                    {/* User Summary */}
                    {summary && (
                        <div className="bg-blue-50 p-4 rounded-md text-sm shadow-md">
                            <p><strong>👤 Age:</strong> {summary.age} years</p>
                            <p><strong>💰 Income:</strong> ₹{summary.income}</p>
                            <p><strong>💸 Expenses:</strong> ₹{summary.expenses}</p>
                            <p><strong>📈 Savings:</strong> ₹{summary.savings}</p>
                            <p><strong>⚖️ Risk Profile:</strong> {summary.risk.charAt(0).toUpperCase() + summary.risk.slice(1)}</p>
                        </div>
                    )}

                    {/* Chart Section */}
                    <div className="bg-white shadow-md p-6 rounded-lg flex justify-center">
                        <PieChart width={320} height={320}>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={110}
                                fill="#8884d8"
                                label
                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={COLORS[index % COLORS.length]}
                                    />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </div>

                    {/* Emergency Fund Recommendation */}
                    <div className="bg-gray-100 p-4 rounded-md shadow">
                        <h3 className="font-semibold mb-1">🛡️ Emergency Fund Recommendation</h3>
                        <p>{emergencyFund}</p>
                    </div>

                    {/* Debt-to-Income Ratio */}
                    <div className="bg-gray-100 p-4 rounded-md shadow">
                        <h3 className="font-semibold mb-1">📉 Debt-to-Income Ratio</h3>
                        <p>{debtToIncome}</p>
                    </div>

                    {/* SIP Recommendations */}
                    {sipRecommendations.length > 0 && (
                        <div className="bg-gray-100 p-4 rounded-md shadow">
                            <h3 className="font-semibold mb-2">📈 Recommended SIPs</h3>
                            <ul className="list-disc pl-5 space-y-1">
                                {sipRecommendations.map((sip, index) => (
                                    <li key={index}>
                                        <strong>{sip.name}</strong> – ₹{sip.amount} per month in {sip.category} ({sip.risk})
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Explanation Section */}
                    <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                        <h2 className="font-semibold mb-2 text-lg">📊 AI Suggestion</h2>
                        <p className="whitespace-pre-line leading-relaxed">{advice}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdviceForm;
