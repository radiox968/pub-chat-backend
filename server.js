const io = require('socket.io')(process.env.PORT || 3000, {
  cors: { origin: "*" }
});

let msgHistory = [];

io.on('connection', (socket) => {
  console.log('Nuovo cliente connesso');
  socket.emit('history_load', msgHistory);

  socket.on('send_message', (data) => {
    let type = 'chat';
    let text = data.text;

    // Gestione comando /me per le azioni
    if (text.startsWith('/me ')) {
        type = 'action';
        text = text.replace('/me ', '');
    }

    const fullData = { 
        user: data.user,
        text: text,
        type: type,
        timestamp: new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }) 
    };

    msgHistory.push(fullData);
    if (msgHistory.length > 100) msgHistory.shift();

    io.emit('receive_message', fullData);
  });

  socket.on('disconnect', () => {
    console.log('Utente disconnesso');
  });
});

console.log('Server Social Club in esecuzione...');
