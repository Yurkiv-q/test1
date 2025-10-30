import { useState } from "react";

const EditableRow = ({ contact, onUpdate, onCancel }) => {
  const [editData, setEditData] = useState({
    firstName: contact.firstName,
    lastName: contact.lastName,
    phone: contact.phone,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!editData.firstName.trim()) newErrors.firstName = "The first name is required";
    if (!editData.lastName.trim()) newErrors.lastName = "The last name is required";
    if (!editData.phone.trim()) newErrors.phone = "The phone is required";
    return newErrors;
  };

  const handleSave = () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onUpdate(contact.id, editData);
  };

  return (
    <tr className="editable-row">
      <td>{contact.id}</td>
      <td>
        <input
          type="text"
          name="firstName"
          value={editData.firstName}
          onChange={handleChange}
          className={errors.firstName ? "input-error" : ""}
        />
        {errors.firstName && (
          <div className="error-message-inline">{errors.firstName}</div>
        )}
      </td>
      <td>
        <input
          type="text"
          name="lastName"
          value={editData.lastName}
          onChange={handleChange}
          className={errors.lastName ? "input-error" : ""}
        />
        {errors.lastName && (
          <div className="error-message-inline">{errors.lastName}</div>
        )}
      </td>
      <td>
        <input
          type="text"
          name="phone"
          value={editData.phone}
          onChange={handleChange}
          className={errors.phone ? "input-error" : ""}
        />
        {errors.phone && (
          <div className="error-message-inline">{errors.phone}</div>
        )}
      </td>
      <td>
        <button onClick={handleSave} className="btn-save">
          Save
        </button>
        <button onClick={onCancel} className="btn-cancel">
          Cancel
        </button>
      </td>
    </tr>
  );
};

export default EditableRow;