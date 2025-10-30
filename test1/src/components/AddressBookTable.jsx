import EditableRow from "./EditableRow";

const AddressBookTable = ({
  contacts,
  editingId,
  onEdit,
  onUpdate,
  onCancel,
  onDelete,
}) => {
  if (contacts.length === 0) {
    return <div className="no-data">No data to display</div>;
  }

  return (
    <div className="table-container">
      <table className="address-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Phone</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) =>
            editingId === contact.id ? (
              <EditableRow
                key={contact.id}
                contact={contact}
                onUpdate={onUpdate}
                onCancel={onCancel}
              />
            ) : (
              <tr key={contact.id}>
                <td>{contact.id}</td>
                <td>{contact.firstName}</td>
                <td>{contact.lastName}</td>
                <td>{contact.phone}</td>
                <td>
                  <button
                    onClick={() => onEdit(contact.id)}
                    className="btn-edit"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(contact.id)}
                    className="btn-delete"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AddressBookTable;