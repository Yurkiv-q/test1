import { useState } from "react";
import AddressBookForm from "./components/AddressBookForm";
import AddressBookTable from "./components/AddressBookTable";
import SearchBar from "./components/SearchBar";
import { useContacts } from "./hooks/useContacts";
import "./App.css";

const App = () => {
  const {
    contacts,
    editingId,
    addContact,
    updateContact,
    deleteContact,
    startEditing,
    cancelEditing,
  } = useContacts();

  const [searchTerm, setSearchTerm] = useState("");

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.phone.includes(searchTerm)
  );

  return (
    <div className="app-container">
      <header className="header">
        <h1>Address Book</h1>
      </header>

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <AddressBookForm onAddContact={addContact} />

      <AddressBookTable
        contacts={filteredContacts}
        editingId={editingId}
        onEdit={startEditing}
        onUpdate={updateContact}
        onCancel={cancelEditing}
        onDelete={deleteContact}
      />
    </div>
  );
};

export default App;