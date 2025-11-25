import { useState } from "react";
import AddExpense from "./components/AddExpense";
import ExpenseList from "./components/ExpenseList";
import Filters from "./components/Filters";
import ChartComponent from "./components/Chart";
import "./App.css";

const App = () => {
  const [filters, setFilters] = useState({ date: "", category: "" });
  return (
    <div className="container">
      <h1>Daily Expense Tracker</h1>

      <div className="grid">
        <div className="col-left">
          <AddExpense />
          <Filters filters={filters} setFilters={setFilters} />
        </div>

        <div className="col-right">
          <ExpenseList filters={filters} />
          <ChartComponent />
        </div>
      </div>
    </div>
  );
};
export default App;
