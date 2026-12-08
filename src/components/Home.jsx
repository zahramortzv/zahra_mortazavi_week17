import "../App.css"
import Modal from "./Modal"
import SearchBar from "./SearchBar"
import ContactsList from "./ContactsList"
import Contacts from "./Contacts"
import { useState,useContext } from "react"
import { ContactContext } from "../context/ContactContext"

function Home() {

  const { state } = useContext(ContactContext);
  const contacts = state.contacts;
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");


  return (
     <div className="app" dir="rtl">
      <header className="top">
        <h1>Contact App</h1>
        <p> تعداد مخاطبین: {contacts.length}</p>
      </header>

      <div className="toolbar">
       <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="جستجو با نام، نام خانوادگی یا ایمیل..."
      />
        <button className="btn primary add-btn" onClick={() => setShowForm(true)}>
          + افزودن
        </button>
      </div>

    <ContactsList search={ search }/>
    
      {showForm && (
        <Modal title="مخاطب جدید" onClose={() => setShowForm(false)}>
          <Contacts onClose={() => setShowForm(false)}/>
        </Modal>
      )}
    </div>
  )
}

export default Home