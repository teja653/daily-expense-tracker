import { useExpense } from "../context/ExpenseContext";

const ExpenseList = ({ filters }) => {
  const { expenses, deleteExpense } = useExpense();

  const filtered = expenses.filter(e => {
    return (!filters.date || e.date === filters.date) &&
           (!filters.category || e.category === filters.category);
  });

  return (
    <div className="card">
      <h2>Expenses</h2>
      <table>
        <thead>
          <tr><th>Title</th><th>Amount</th><th>Date</th><th>Category</th><th>Action</th></tr>
        </thead>
        <tbody>
          {filtered.length === 0 && <tr><td colSpan="5">No expenses found.</td></tr>}
          {filtered.map(e => (
            <tr key={e.id}>
              <td>{e.title}</td>
              <td>₹{e.amount}</td>
              <td>{e.date}</td>
              <td>{e.category}</td>
              <td><button onClick={() => { if (confirm('Delete this expense')) deleteExpense(e.id);}}>Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseList;
