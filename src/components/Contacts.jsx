
import { useContext } from "react";
import { ContactContext } from "../context/ContactContext";
import ContactForm from "./ContactForm";

function Contacts({ onClose }) {
  const { state, addContact } = useContext(ContactContext);

  const addHandler = async (data) => {
    try {
      await addContact(data);
      onClose();
    } catch (error) {
      console.error("Error adding contact:", error);
    }
  };

  const onCancel = () => onClose();

  return (
    <ContactForm
      contacts={state.contacts}
      onSubmit={addHandler}
      onCancel={onCancel}
      submitText="افزودن مخاطب"
    />
  );
}

export default Contacts;
