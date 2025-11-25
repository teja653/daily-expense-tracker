import { useState } from "react";
import { useExpense } from "../context/ExpenseContext";

const AddExpense = () => {
  const { addExpense } = useExpense();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("Food");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount || !date) {
      alert("Please fill all required fields");
      return;
    }
    addExpense({ id: Date.now(), title, amount: Number(amount), date, category });
    setTitle(""); setAmount(""); setDate(""); setCategory("Food");
  };

  return (
    <div className="card">
      <h2>Add Expense</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
        <input type="number" placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} />
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
        <select value={category} onChange={e=>setCategory(e.target.value)}>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Other</option>
        </select>
        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
};

export default AddExpense;
