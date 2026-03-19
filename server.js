const io = require('socket.io')(process.env.PORT || 3000, {
  cors: { origin: "*" }
});

// Array per memorizzare gli ultimi messaggi (Storico)
let msgHistory = [];

io.on('connection', (socket) => {
  console.log('Nuovo cliente connesso');

  // Appena si connette, gli mandiamo i messaggi precedenti
  socket.emit('history_load', msgHistory);

  socket.on('send_message', (data) => {
    // Aggiungiamo l'orario del server per precisione
    const fullData = { 
        ...data, 
        timestamp: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) 
    };

    // Salviamo il messaggio nello storico
    msgHistory.push(fullData);
    if (msgHistory.length > 20) msgHistory.shift(); // Teniamo solo gli ultimi 20

    io.emit('receive_message', fullData);
  });

  socket.on('disconnect', () => {
    console.log('Utente disconnesso');
  });
});

console.log('Server Social Club in esecuzione...');
