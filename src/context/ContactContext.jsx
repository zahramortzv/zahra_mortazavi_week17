import { createContext,useEffect, useReducer } from 'react'
import { getContacts,  
    createContact,
    updateContact as updateContactApi,
    removeContact,
} from '../services/contactsApi'
import { contactReducer } from '../flux/reducer';
import { initialState } from '../flux/initialState';


export const ContactContext = createContext()

function ContactProvider({children}) {
    const [state, dispatch] = useReducer(
        contactReducer,
        initialState
    );

    useEffect(()=>{
        const fetchContacts = async () => {
            try {
                const data = await getContacts();
                dispatch({
                    type:"SET_CONTACT",
                    payload:data
                })
            } catch (error) {
                  console.error(error);
            }
        }
        fetchContacts();
    },[])

    const addContact  = async (contact) => {
        const newContact = await createContact(contact);
        dispatch({
            type: "ADD_CONTACT",
            payload: newContact
        });
    }

    const editContact = async (id, updatedContact) => {
        const result = await updateContactApi(id, updatedContact);

        dispatch({
            type: "EDIT_CONTACT",
            payload: result,
        });
        return result;
    };

    const deleteContact = async(id) =>{
        await removeContact(id);
        dispatch({
            type:"DELETE_CONTACT",
            payload:id
        })
    }

    const deleteContacts = async (ids) => {
    await Promise.all(ids.map((id) => removeContact(id)));

    dispatch({
        type: "DELETE_CONTACTS",
        payload: ids,
    });
};


  return (
    <ContactContext.Provider value={{state,dispatch,addContact,editContact,deleteContact,deleteContacts }}>
        {children}
    </ContactContext.Provider>
  )
}

export default ContactProvider