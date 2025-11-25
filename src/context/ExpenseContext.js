import { createContext, useContext, useEffect, useState } from "react";
const ExpenseContext = createContext();
export const useExpense = () => useContext(ExpenseContext);

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("expenses")) || [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (exp) => setExpenses(prev => [...prev, exp]);
  const deleteExpense = (id) => setExpenses(prev => prev.filter(e => e.id !== id));
  const updateExpense = (updated) => setExpenses(prev => prev.map(e => e.id === updated.id ? updated : e));

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense, updateExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
};
