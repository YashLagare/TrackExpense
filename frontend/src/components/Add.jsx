import React, { useState } from "react";
import { modalStyles } from "../assets/dummyStyles";
import { X } from "lucide-react";
import { toast } from "react-toastify";

const AddTransactionModal = ({
  showModal,
  setShowModal,
  newTransaction,
  setNewTransaction,
  handleAddTransaction,
  type = "both",
  title = "Add New Transaction",
  buttonText = "Add Transaction",
  categories = [
    "Food",
    "Housing",
    "Transport",
    "Shopping",
    "Entertainment",
    "Utilities",
    "Healthcare",
    "Salary",
    "Freelance",
    "Investments",
    "Bonus",
    "Other",
  ],
  color = "teal",
  loading = false,
}) => {
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");

  if (!showModal) return null;

  // Get current date in YYYY-MM-DD format
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentDate = today.toISOString().split("T")[0];
  const minDate = `${currentYear}-01-01`;

  const colorClass = modalStyles.colorClasses[color];
  const inputClass = (field) =>
    `${modalStyles.input(colorClass.ring)} ${
      errors[field] ? "border-red-300 focus:ring-red-300" : ""
    }`;
  const handleClose = () => {
    setErrors({});
    setFormError("");
    setShowModal(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!newTransaction.description?.trim()) {
      nextErrors.description = "Description is required";
    }

    const amount = Number(newTransaction.amount);
    if (!newTransaction.amount) {
      nextErrors.amount = "Amount is required";
    } else if (!Number.isFinite(amount) || amount <= 0) {
      nextErrors.amount = "Amount must be greater than 0";
    }

    if (!newTransaction.date) {
      nextErrors.date = "Date is required";
    } else if (
      newTransaction.date < minDate ||
      newTransaction.date > currentDate
    ) {
      nextErrors.date = "Choose a date within the allowed range";
    }

    setErrors(nextErrors);
    setFormError("");
    if (Object.keys(nextErrors).length > 0) return;

    try {
      await handleAddTransaction();
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "Unable to save this transaction. Please try again.";
      setFormError(message);
      toast.error(message);
    }
  };

  return (
    <div className={modalStyles.overlay}>
      <div className={modalStyles.modalContainer}>
        <div className={modalStyles.modalHeader}>
          <h3 className={modalStyles.modalTitle}>{title}</h3>
          <button
            type="button"
            onClick={handleClose}
            className={modalStyles.closeButton}
            disabled={loading}
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className={modalStyles.form}>
            <div>
              <label
                htmlFor="transaction-description"
                className={modalStyles.label}
              >
                Description
              </label>
              <input
                type="text"
                id="transaction-description"
                value={newTransaction.description}
                onChange={(e) => {
                  setNewTransaction((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }));
                  setErrors((prev) => ({ ...prev, description: "" }));
                  setFormError("");
                }}
                className={inputClass("description")}
                placeholder={
                  type === "both"
                    ? "Salary, Funds, etc."
                    : "Groceries, Rent, etc."
                }
                disabled={loading}
                aria-invalid={Boolean(errors.description)}
                aria-describedby={
                  errors.description
                    ? "transaction-description-error"
                    : undefined
                }
              />
              {errors.description && (
                <p
                  id="transaction-description-error"
                  className="mt-1 text-sm text-red-600"
                >
                  {errors.description}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="transaction-amount" className={modalStyles.label}>
                Amount
              </label>
              <input
                type="number"
                id="transaction-amount"
                min="0.01"
                step="0.01"
                value={newTransaction.amount}
                onChange={(e) => {
                  setNewTransaction((prev) => ({
                    ...prev,
                    amount: e.target.value,
                  }));
                  setErrors((prev) => ({ ...prev, amount: "" }));
                  setFormError("");
                }}
                className={inputClass("amount")}
                placeholder="0.00"
                disabled={loading}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={
                  errors.amount ? "transaction-amount-error" : undefined
                }
              />
              {errors.amount && (
                <p
                  id="transaction-amount-error"
                  className="mt-1 text-sm text-red-600"
                >
                  {errors.amount}
                </p>
              )}
            </div>

            {type === "both" && (
              <div>
                <label className={modalStyles.label}>Type</label>
                <div className={modalStyles.typeButtonContainer}>
                  <button
                    type="button"
                    className={modalStyles.typeButton(
                      newTransaction.type === "income",
                      modalStyles.colorClasses.teal.typeButtonSelected,
                    )}
                    onClick={() => {
                      setNewTransaction((prev) => ({ ...prev, type: "income" }));
                      setFormError("");
                    }}
                    disabled={loading}
                  >
                    Income
                  </button>
                  <button
                    type="button"
                    className={modalStyles.typeButton(
                      newTransaction.type === "expense",
                      modalStyles.colorClasses.orange.typeButtonSelected,
                    )}
                    onClick={() => {
                      setNewTransaction((prev) => ({
                        ...prev,
                        type: "expense",
                      }));
                      setFormError("");
                    }}
                    disabled={loading}
                  >
                    Expense
                  </button>
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="transaction-category"
                className={modalStyles.label}
              >
                Category
              </label>
              <select
                id="transaction-category"
                value={newTransaction.category}
                onChange={(e) => {
                  setNewTransaction((prev) => ({
                    ...prev,
                    category: e.target.value,
                  }));
                  setFormError("");
                }}
                className={modalStyles.input(colorClass.ring)}
                disabled={loading}
              >
                {categories.map((cat) => (
                  <option value={cat} key={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="transaction-date" className={modalStyles.label}>
                Date
              </label>
              <input
                type="date"
                id="transaction-date"
                value={newTransaction.date}
                onChange={(e) => {
                  setNewTransaction((prev) => ({
                    ...prev,
                    date: e.target.value,
                  }));
                  setErrors((prev) => ({ ...prev, date: "" }));
                  setFormError("");
                }}
                className={inputClass("date")}
                min={minDate}
                max={currentDate}
                disabled={loading}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={
                  errors.date ? "transaction-date-error" : undefined
                }
              />
              {errors.date && (
                <p
                  id="transaction-date-error"
                  className="mt-1 text-sm text-red-600"
                >
                  {errors.date}
                </p>
              )}
            </div>

            {formError && (
              <p className="text-sm text-red-600" role="alert">
                {formError}
              </p>
            )}

            <button
              type="submit"
              className={modalStyles.submitButton(colorClass.button)}
              disabled={loading}
            >
              {loading ? "Saving..." : buttonText}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;
