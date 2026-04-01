import React from "react";
import "./ExpenseTable.css";
import { FaTrash, FaEdit } from "react-icons/fa";

const ExpenseTable = ({ expenses, onDelete , showActions ,onEdit }) => {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="table-container">
        <p className="no-data">No expenses found.</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="modern-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Note</th>
            {showActions && <th>Actions</th>}
          </tr>
        </thead>

        <tbody>
          {expenses.map((item) => (
            <tr key={item.id}>
              <td>{item.expense_date}</td>

              <td>
                <span className="badge">
  {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
</span>
              </td>

              <td className="amount-cell">
                ₹{new Intl.NumberFormat("en-IN").format(item.amount)}
              </td>

              <td>{item.note || "-"}</td>

              <td className="actions-cell">
  {showActions && (
    <>
      <button
        className="edit-btn"
        onClick={() => onEdit(item)}
      >
        <FaEdit />
      </button>

      <button
        className="delete-btn"
        onClick={() => onDelete(item.id)}
      >
        <FaTrash />
      </button>
    </>
  )}
</td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default ExpenseTable;