import { useExpense } from "../context/ExpenseContext";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

const ChartComponent = () => {
  const { expenses } = useExpense();
  const monthly = {};
  expenses.forEach(e => {
    if (!e.date) return;
    const m = e.date.slice(0,7);
    monthly[m] = (monthly[m] || 0) + Number(e.amount || 0);
  });
  const data = Object.entries(monthly).sort().map(([month,total])=>({ month, total }));

  return (
    <div className="card">
      <h2>Monthly Chart</h2>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartComponent;
