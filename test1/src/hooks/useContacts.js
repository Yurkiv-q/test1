import { useState } from "react";

export const useContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const addContact = (contact) => {
    const newContact = {
      id: Date.now(),
      ...contact,
    };
    setContacts([...contacts, newContact]);
  };

  const updateContact = (id, updatedContact) => {
    setContacts(
      contacts.map((contact) =>
        contact.id === id ? { ...contact, ...updatedContact } : contact
      )
    );
    setEditingId(null);
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter((contact) => contact.id !== id));
  };

  const startEditing = (id) => {
    setEditingId(id);
  };

  const cancelEditing = () => {
    setEditingId(null);
  };

  return {
    contacts,
    editingId,
    addContact,
    updateContact,
    deleteContact,
    startEditing,
    cancelEditing,
  };
};