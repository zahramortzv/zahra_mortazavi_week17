import Home from "./components/Home";
import ContactProvider from "./context/ContactContext";

function App() {
  return (
    <ContactProvider>
      <Home/>
    </ContactProvider>
  );
}

export default App;