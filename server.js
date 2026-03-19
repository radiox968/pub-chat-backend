const io = require('socket.io')(process.env.PORT || 3000, {
  cors: { origin: "*" } // Permette al tuo sito di connettersi
});

io.on('connection', (socket) => {
  console.log('Nuovo cliente connesso');

  // Quando un utente invia un messaggio
  socket.on('send_message', (data) => {
    // Lo invia a TUTTI gli altri, incluso il mittente
    io.emit('receive_message', data);
  });

  socket.on('disconnect', () => {
    console.log('Utente disconnesso');
  });
});

console.log('Server in esecuzione...');