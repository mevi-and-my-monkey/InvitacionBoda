import { useState } from 'react';
import Envelope from './components/Envelope';
import Invitation from './components/Invitation';
import './App.css';

// Nombre del invitado y número de pases vienen de la URL (?invitado=...&boletos=...).
function readUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const invitado = params.get('invitado');
  const boletos = params.get('boletos');
  return {
    guestName: invitado || 'Invitado Especial',
    tickets: boletos ? (parseInt(boletos, 10) || 1) : 1,
  };
}

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [{ guestName, tickets }] = useState(readUrlParams);

  return (
    <div className="app-container">
      {!isOpen ? (
        <Envelope guestName={guestName} onOpen={() => setIsOpen(true)} />
      ) : (
        <Invitation guestName={guestName} tickets={tickets} />
      )}
    </div>
  );
}

export default App;
