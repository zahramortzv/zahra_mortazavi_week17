
import "../App.css";
import { useState, useContext } from "react";
import Modal from "./Modal";
import { ContactContext } from "../context/ContactContext";
import ContactItem from "./ContactItem";
import ContactForm from "./ContactForm";

function ContactsList({ search }) {
  const {
    state,
    editContact,
    deleteContact,
    deleteContacts,
  } = useContext(ContactContext);

  const contacts = state.contacts;

  const filteredContact = contacts.filter((contact) => {
    const searchValue = search.toLowerCase().trim();

    return (
      contact.name.toLowerCase().includes(searchValue) ||
      contact.lastName.toLowerCase().includes(searchValue) ||
      contact.email.toLowerCase().includes(searchValue) ||
      contact.phone.includes(searchValue)
    );
  });

  const [contactToEdit, setContactToEdit] = useState(null);
  const [contactToDelete, setContactToDelete] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [showBulkConfirm, setShowBulkConfirm] = useState(false);

  // ویرایش مخاطب
  const confirmEdit = async (data) => {
    try {
      await editContact(contactToEdit.id, data);
      setContactToEdit(null);
    } catch (error) {
      console.error("Error editing contact:", error);
    }
  };

  // حذف یک مخاطب
  const confirmDelete = async () => {
    try {
      await deleteContact(contactToDelete.id);

      setSelectedIds((ids) =>
        ids.filter((id) => id !== contactToDelete.id)
      );

      setContactToDelete(null);
    } catch (error) {
      console.error("Error deleting contact:", error);
    }
  };

  // انتخاب و لغو انتخاب مخاطب
  const toggleSelect = (id) => {
    setSelectedIds((ids) =>
      ids.includes(id)
        ? ids.filter((x) => x !== id)
        : [...ids, id]
    );
  };

  // حذف گروهی
  const confirmBulkDelete = async () => {
    try {
      await deleteContacts(selectedIds);

      setSelectedIds([]);
      setShowBulkConfirm(false);
    } catch (error) {
      console.error("Error deleting contacts:", error);
    }
  };

  return (
    <>
      <ul className="list">
        {filteredContact.map((contact) => (
          <ContactItem
            key={contact.id}
            contact={contact}
            selected={selectedIds.includes(contact.id)}
            onSelect={toggleSelect}
            onEdit={setContactToEdit}
            onDelete={setContactToDelete}
          />
        ))}
      </ul>

      {/* فرم ویرایش */}
      {contactToEdit && (
        <Modal
          title="ویرایش مخاطب"
          onClose={() => setContactToEdit(null)}
        >
          <ContactForm
            contact={contactToEdit}
            contacts={contacts}
            onSubmit={confirmEdit}
            onCancel={() => setContactToEdit(null)}
            submitText="ذخیره تغییرات"
          />
        </Modal>
      )}

      {/* تایید حذف یک مخاطب */}
      {contactToDelete && (
        <Modal
          title="تایید حذف"
          onClose={() => setContactToDelete(null)}
        >
          <p>
            آیا از حذف «{contactToDelete.name}{" "}
            {contactToDelete.lastName}» اطمینان دارید؟
            این کار قابل بازگشت نیست.
          </p>

          <div className="actions">
            <button
              className="btn soft"
              onClick={() => setContactToDelete(null)}
            >
              انصراف
            </button>

            <button
              className="btn danger"
              onClick={confirmDelete}
            >
              بله، حذف کن
            </button>
          </div>
        </Modal>
      )}

      {/* دکمه حذف گروهی */}
      {selectedIds.length > 1 && (
        <div className="bulk">
          <span>
            <button
              className="btn soft"
              onClick={() => setSelectedIds([])}
            >
              لغو
            </button>{" "}

            <button
              className="btn danger"
              onClick={() => setShowBulkConfirm(true)}
            >
              حذف گروهی
            </button>
          </span>
        </div>
      )}

      {/* تایید حذف گروهی */}
      {showBulkConfirm && (
        <Modal
          title="تایید حذف گروهی"
          onClose={() => setShowBulkConfirm(false)}
        >
          <p>
            {selectedIds.length} مخاطب انتخاب‌شده حذف شوند؟
            این کار قابل بازگشت نیست.
          </p>

          <div className="actions">
            <button
              className="btn soft"
              onClick={() => setShowBulkConfirm(false)}
            >
              انصراف
            </button>

            <button
              className="btn danger"
              onClick={confirmBulkDelete}
            >
              بله، حذف کن
            </button>
          </div>
        </Modal>
      )}

      {filteredContact.length === 0 && (
        <p>موردی یافت نشد</p>
      )}
    </>
  );
}

export default ContactsList;
