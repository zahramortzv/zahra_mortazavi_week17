import "../App.css";
import {useState, useContext } from "react";
import Modal from "./Modal";
import { ContactContext } from "../context/ContactContext";


function ContactsList({search}) {

  const { state,editContact,deleteContact,deleteContacts  } = useContext(ContactContext);
  const contacts = state.contacts;

  const filteredContact = contacts.filter((contact) =>{
    const searchValue = search.toLowerCase().trim();
    return (
    contact.name.toLowerCase().includes(searchValue) ||
    contact.lastName.toLowerCase().includes(searchValue) ||
    contact.email.toLowerCase().includes(searchValue) ||
    contact.phone.includes(searchValue)
  );
  })

    const [contactToEdit, setContactToEdit] = useState(null);
    const [contactToDelete, setContactToDelete] = useState(null);
    const [error, setError] = useState("");
    const [selectedIds, setSelectedIds] = useState([]);
    const [showBulkConfirm, setShowBulkConfirm] = useState(false);

    const changeHandler = (e) => {
    const { name, value } = e.target;
    setError("");
    setContactToEdit((contact) => ({ ...contact, [name]: value }));
  };

    const confirmEdit = async(e) => {
      e.preventDefault();
      if(!contactToEdit.name || !contactToEdit.lastName || !contactToEdit.email || !contactToEdit.phone){
      setError("لطفاً همه‌ی فیلدها را پر کنید");
      return; 
      }

    try {
      await editContact(contactToEdit.id, contactToEdit);
      setContactToEdit(null);
      setError("");
    } catch (error) {
      setError("ویرایش مخاطب با خطا مواجه شد");
    }
  };

const confirmDelete = async () => {
  try {
    await deleteContact(contactToDelete.id);

    setSelectedIds(ids =>
      ids.filter(id => id !== contactToDelete.id)
    );

    setContactToDelete(null);
  } catch (error) {
    setError("حذف مخاطب با خطا مواجه شد");
  }
};

  const toggleSelect = (id) => {
    setSelectedIds(ids =>
    ids.includes(id)
      ? ids.filter(x => x !== id)
      : [...ids, id]
  );
};

const confirmBulkDelete = async () => {
    try {
        await deleteContacts(selectedIds);

        setSelectedIds([]);
        setShowBulkConfirm(false);
    } catch (error) {
        setError("حذف گروهی با خطا مواجه شد");
    }
};

  return (
  <>
    <ul className="list">
      {contacts.length && filteredContact.map((contact) => (
        <li key={contact.id} className="item">
          <input type="checkbox" className="item-check" aria-label="انتخاب"
            checked={selectedIds.includes(contact.id)}
            onChange={() => toggleSelect(contact.id)}
          />
          <span className="item-avatar">{contact.name[0]}</span>
          <b className="item-cell">{contact.name} {contact.lastName}</b>
          <span className="item-cell" dir="ltr">{contact.email}</span>
          <span className="item-cell" dir="ltr">{contact.phone}</span>
          <div className="item-actions">
            <button className="icon-btn" title="ویرایش" aria-label="ویرایش"  onClick={() => setContactToEdit(contact)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" />
              </svg>
            </button>

            <button className="icon-btn del" title="حذف" aria-label="حذف" onClick={()=>setContactToDelete(contact)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
              </svg>
            </button>
            </div>
        </li>
      ))}
    </ul>
    {contactToEdit && (
        <Modal title="ویرایش مخاطب" onClose={() => setContactToEdit(null)}>
    
          <form noValidate onSubmit={confirmEdit}>
            <div className="row">
              <label className="field">
                <span>نام</span>
                <input name="name" value={contactToEdit.name} type="text" onChange={changeHandler} /> 
              </label>

              <label className="field">
                <span>نام خانوادگی</span>
                <input name="lastName" value={contactToEdit.lastName} type="text" onChange={changeHandler} />
              </label>
            </div>

            <label className="field">
              <span>ایمیل</span>
              <input name="email" type="email" dir="ltr" value={contactToEdit.email} onChange={changeHandler} />
            </label>

            <label className="field">
              <span>شماره موبایل</span>
              <input name="phone" inputMode="numeric" dir="ltr" maxLength={11} value={contactToEdit.phone} onChange={changeHandler} />
            </label>
            {error && <p className="form-error" role="alert">{error}</p>}   
            <div className="actions">
              <button type="button" className="btn soft" onClick={() => setContactToEdit(null)}>انصراف</button>
              <button className="btn primary" onClick={() => setContactToEdit(contactToEdit)}>ذخیره</button>
            </div>
        </form>
        </Modal>
      )}
    {contactToDelete && (
      <Modal title="تایید حذف" onClose={() => setContactToDelete(null)}>
        <p>
          آیا از حذف «{contactToDelete.name} {contactToDelete.lastName}» اطمینان دارید؟
          این کار قابل بازگشت نیست.
        </p>
        <div className="actions">
          <button className="btn soft" onClick={() => setContactToDelete(null)}>انصراف</button>
          <button className="btn danger" onClick={confirmDelete}>بله، حذف کن</button>
        </div>
      </Modal>
    )}
    {(selectedIds.length > 0 && selectedIds.length >1) &&(
      <div className="bulk">
        <span>
          <button className="btn soft" onClick={() => setSelectedIds([])}>لغو</button>{" "}
          <button className="btn danger" onClick={() => setShowBulkConfirm(true)}>حذف گروهی</button>
        </span>
      </div>
    )}
    {showBulkConfirm && (
      <Modal title="تایید حذف گروهی" onClose={() => setShowBulkConfirm(false)}>
        <p>{selectedIds.length} مخاطب انتخاب‌شده حذف شوند؟ این کار قابل بازگشت نیست.</p>
        <div className="actions">
          <button className="btn soft" onClick={() => setShowBulkConfirm(false)}>انصراف</button>
          <button className="btn danger" onClick={() => confirmBulkDelete()}>بله، حذف کن</button>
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