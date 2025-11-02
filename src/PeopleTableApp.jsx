import React, { useState } from "react";

export default function PeopleTableApp() {
  const [formData, setFormData] = useState({ place: "", name: "", age: "" });
  const [people, setPeople] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = () => {
    if (!formData.place || !formData.name || !formData.age) return;
    setPeople((prev) => [...prev, formData]);
    setFormData({ place: "", name: "", age: "" });
  };

  const handleClear = () => {
    setFormData({ place: "", name: "", age: "" });
  };

  const handleRemove = (index) => {
    setPeople((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "40px auto",
        padding: 20,
        borderRadius: 10,
        backgroundColor: "white",
        boxShadow:
          "0 4px 6px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.06)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", fontWeight: "bold" }}>
        Add People to Table
      </h2>
      <p style={{ textAlign: "center", marginTop: -10, marginBottom: 20, fontSize: 14 }}>
        Enter Place, Name, and Age, then click Add.
      </p>

      <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
        <div style={{ flex: 1 }}>
          <label htmlFor="place">Place</label>
          <input
            type="text"
            id="place"
            name="place"
            placeholder="e.g. Mumbai"
            value={formData.place}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 6,
              border: "1px solid #ccc",
              marginTop: 4,
            }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="e.g. Akash"
            value={formData.name}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 6,
              border: "1px solid #ccc",
              marginTop: 4,
            }}
          />
        </div>
        <div style={{ flex: 1 }}>
          <label htmlFor="age">Age</label>
          <input
            type="number"
            id="age"
            name="age"
            placeholder="e.g. 24"
            value={formData.age}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: 8,
              borderRadius: 6,
              border: "1px solid #ccc",
              marginTop: 4,
            }}
          />
        </div>
      </div>

      <div style={{ marginBottom: 20 }}>
        <button
          onClick={handleAdd}
          style={{
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            padding: "8px 16px",
            borderRadius: 6,
            cursor: "pointer",
            fontWeight: "bold",
            marginRight: 10,
          }}
        >
          Add
        </button>
        <button
          onClick={handleClear}
          style={{
            backgroundColor: "white",
            border: "1px solid #ccc",
            padding: "8px 16px",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Clear
        </button>
      </div>

      {people.length === 0 ? (
        <div
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: 8,
            padding: 20,
            textAlign: "center",
            color: "#6b7280",
            fontSize: 14,
          }}
        >
          No entries yet. Add your first row!
        </div>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            borderRadius: 8,
            overflow: "hidden",
            boxShadow: "0 0 0 1px #e5e7eb",
          }}
        >
          <thead style={{ backgroundColor: "#f9fafb" }}>
            <tr>
              <th
                style={{
                  textAlign: "left",
                  padding: "12px 16px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                Place
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: "12px 16px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                Name
              </th>
              <th
                style={{
                  textAlign: "left",
                  padding: "12px 16px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                Age
              </th>
              <th
                style={{
                  padding: "12px 16px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              ></th>
            </tr>
          </thead>
          <tbody>
            {people.map((person, index) => (
              <tr key={index} style={{ borderBottom: "1px solid #e5e7eb" }}>
                <td style={{ padding: "12px 16px" }}>{person.place}</td>
                <td style={{ padding: "12px 16px" }}>{person.name}</td>
                <td style={{ padding: "12px 16px" }}>{person.age}</td>
                <td style={{ padding: "12px 16px" }}>
                  <button
                    onClick={() => handleRemove(index)}
                    style={{
                      backgroundColor: "#fecaca",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: 6,
                      cursor: "pointer",
                      color: "#b91c1c",
                      fontWeight: "bold",
                    }}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
