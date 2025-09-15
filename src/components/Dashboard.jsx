import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { logout } from '../api/auth';
import AIInvestmentAdvisor from "../components/AIInvestmentAdvisor";
import AIChatbot from './AIChatbot';


const Dashboard = () => {
    const navigate = useNavigate();

    // Redirect to login if no token
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
        }
    }, [navigate]);

    const handleLogout = async () => {
        try {
            const token = localStorage.getItem("token");
            await fetch("http://127.0.0.1:8000/logout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
            });

            localStorage.removeItem("token");
            window.location.href = "/login"; // redirect
        } catch (err) {
            console.error("Logout failed", err);
        }
    };

    const features = [
        { title: 'Mutual Funds', route: '/mutual-funds' },
        { title: 'SIP Calculator', route: '/sip' },
        { title: 'SWP Calculator', route: '/swp' },
        { title: 'Emergency Fund Planner', route: '/emergency' },
        { title: 'AI Personal Finance Advisor', route: '/ai-finance' },
        { title: 'Retirement Planning', route: '/retirement' },
        { title: 'Tax Saving Strategies', route: '/tax-saving' },
    ];

    return (
        <div className="max-w-md mx-auto p-4">
            <h1 className="text-2xl font-bold text-center mb-6 flex items-center justify-center gap-2">
                <span role="img" aria-label="briefcase">💼</span>
                <span>Personal Finance Dashboard</span>
            </h1>

            <div className="flex flex-col gap-4">
                {features.map((feature, index) => (
                    <button
                        key={index}
                        onClick={() => navigate(feature.route)}
                        className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-lg py-4 rounded-xl shadow-md hover:scale-105 transition-all duration-200"
                    >
                        {feature.title}
                    </button>
                ))}
            </div>
            <div>
            {/* Your dashboard content */}
            <AIChatbot />
            </div>
            <div style={{ padding: "20px" }}>
                <h1>Welcome to Dashboard</h1>
                <button onClick={handleLogout} style={{ background: "red", color: "white", padding: "10px 15px", border: "none", borderRadius: "5px" }}>
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
