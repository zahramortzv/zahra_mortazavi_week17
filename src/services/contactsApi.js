
const BASE_URL = "http://localhost:3001/contacts";


export const getContacts = async () => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch contacts");
  }

  return await response.json();
};


export const createContact = async (contact) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(contact),
  });

  if (!response.ok) {
    throw new Error("Failed to create contact");
  }

  return await response.json();
};


export const updateContact = async (id, updatedContact) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedContact),
  });

  if (!response.ok) {
    throw new Error("Failed to update contact");
  }

  return await response.json();
};


export const removeContact = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete contact");
  }

  return id;
};

