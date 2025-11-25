const Filters = ({ filters, setFilters }) => {
  return (
    <div className="card">
      <h2>Filters</h2>
      <input type="date" value={filters.date} onChange={e => setFilters({ ...filters, date: e.target.value })} />
      <select value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}>
        <option value="">All Categories</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Shopping">Shopping</option>
        <option value="Other">Other</option>
      </select>
      <button onClick={() => setFilters({ date: "", category: "" })}>Clear</button>
    </div>
  );
};

export default Filters;
