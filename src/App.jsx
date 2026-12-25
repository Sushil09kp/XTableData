import { useState } from "react";
import "./App.css";

const EMPTY = { place: "", name: "", age: "" };

const FIELDS = [
  { key: "place", label: "Place", type: "text", placeholder: "e.g. Mumbai" },
  { key: "name", label: "Name", type: "text", placeholder: "e.g. Akash" },
  { key: "age", label: "Age", type: "number", placeholder: "e.g. 24" },
];

function App() {
  const [form, setForm] = useState(EMPTY);
  const [rows, setRows] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const place = form.place.trim();
    const name = form.name.trim();
    const age = form.age.trim();
    if (!place || !name || !age) return;

    setRows((prev) => [...prev, { id: crypto.randomUUID(), place, name, age }]);
    setForm(EMPTY);
  };

  const removeRow = (id) => {
    setRows((prev) => prev.filter((row) => row.id !== id));
  };

  return (
    <main className="card">
      <h1>Add People to Table</h1>
      <p className="subtitle">Enter Place, Name, and Age, then click Add.</p>

      <form onSubmit={handleSubmit}>
        <div className="fields">
          {FIELDS.map((field) => (
            <label key={field.key}>
              {field.label}
              <input
                type={field.type}
                name={field.key}
                placeholder={field.placeholder}
                min={field.type === "number" ? "0" : undefined}
                value={form[field.key]}
                onChange={handleChange}
              />
            </label>
          ))}
        </div>

        <div className="actions">
          <button type="submit" className="add">
            Add
          </button>
          <button type="button" className="clear" onClick={() => setForm(EMPTY)}>
            Clear
          </button>
        </div>
      </form>

      {rows.length === 0 ? (
        <p className="empty">No entries yet. Add your first row!</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Place</th>
                <th>Name</th>
                <th>Age</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.place}</td>
                  <td>{row.name}</td>
                  <td>{row.age}</td>
                  <td>
                    <button
                      type="button"
                      className="remove"
                      onClick={() => removeRow(row.id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default App;