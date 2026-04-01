import React, { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import ExpenseTable from "../components/expenses/ExpenseTable";
import { getExpenses, addExpense, deleteExpense, updateExpense } from "../services/api";

import "./Expenses.css";

function Expenses() {

  const email = localStorage.getItem("userEmail");
  const initials = email ? email[0].toUpperCase() : "U";

  const [expenses, setExpenses] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [searchCategory, setSearchCategory] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [formData, setFormData] = useState({
    category: "",
    amount: "",
    expense_date: "",
    note: ""
  });

  useEffect(() => {
    fetchExpenses();
  }, []);

  useEffect(() => {

    const timer = setTimeout(() => {
      fetchExpenses();
    }, 500);

    return () => clearTimeout(timer);

  }, [searchCategory, fromDate, toDate]);


  const fetchExpenses = async () => {

    try {

      let query = "";

      if (searchCategory) {
        query += `category=${searchCategory.toLowerCase()}`;
      }

      if (fromDate) {
        query += `${query ? "&" : ""}from=${fromDate}`;
      }

      if (toDate) {
        query += `${query ? "&" : ""}to=${toDate}`;
      }

      const data = await getExpenses(query);

      setExpenses(data || []);

    } catch (err) {
      console.error("Error fetching expenses:", err);
    }

  };


  const handleAddExpense = async () => {

    try {

      const normalizedData = {
        ...formData,
        category: formData.category.toLowerCase()
      };

      if (formData.id) {
        await updateExpense(formData.id, normalizedData);
      } else {
        await addExpense(normalizedData);
      }

      setShowModal(false);

      setFormData({
        category: "",
        amount: "",
        expense_date: "",
        note: ""
      });

      fetchExpenses();

    } catch (err) {
      console.error("Error adding expense:", err);
    }

  };


  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this expense?"
    );

    if (!confirmDelete) return;

    try {
      await deleteExpense(id);
      fetchExpenses();
    } catch (err) {
      console.error("Delete error:", err);
    }

  };


  const handleEdit = (expense) => {
    setFormData(expense);
    setShowModal(true);
  };


  return (
    <>
      <Sidebar />

      <div className="dashboard-container">

        <header className="dashboard-header">

          <div className="filters-wrapper">

            <div className="filters">

              <input
                type="text"
                placeholder="🔍 Search category"
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)} />

              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)} />

              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)} />

              <button
                className="clear-btn"
                onClick={() => {
                  setSearchCategory("");
                  setFromDate("");
                  setToDate("");
                } }
              >
                Clear
              </button>

            </div>

          </div>

          <div className="avatar">{initials}</div>

        </header>


        <section className="table-section">

          <ExpenseTable
            expenses={expenses}
            onDelete={handleDelete}
            showActions={true}
            onEdit={handleEdit} />

        </section>


        <button
          className="fab-add"
          onClick={() => {
            setFormData({
              category: "",
              amount: "",
              expense_date: "",
              note: ""
            });
            setShowModal(true);
          } }
        >
          +
        </button>


        {showModal && (
          <div className="modal-overlay">

            <div className="modal-box">

              <h3>{formData.id ? "Edit Expense" : "Add Expense"}</h3>

              <input
                type="text"
                placeholder="Category"
                value={formData.category}
                onChange={(e) => setFormData({
                  ...formData,
                  category: e.target.value
                })} />

              <input
                type="number"
                placeholder="Amount"
                value={formData.amount}
                onChange={(e) => setFormData({
                  ...formData,
                  amount: e.target.value
                })} />

              <input
                type="date"
                value={formData.expense_date}
                onChange={(e) => setFormData({
                  ...formData,
                  expense_date: e.target.value
                })} />

              <input
                type="text"
                placeholder="Note"
                value={formData.note}
                onChange={(e) => setFormData({
                  ...formData,
                  note: e.target.value
                })} />

              <div className="modal-actions">

                <button onClick={() => setShowModal(false)}>
                  Cancel
                </button>

                <button onClick={handleAddExpense}>
                  {formData.id ? "Update" : "Add"}
                </button>

              </div>

            </div>

          </div>
        )}

      </div>
    </>
  );
}

export default Expenses;