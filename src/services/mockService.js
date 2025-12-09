// This simulates a database or socket connection
export const simulateIncomingMessage = (callback) => {
  const responses = [
    "Hello there!",
    "That is interesting.",
    "I'm just a React bot 🤖",
    "Tell me more!",
    "React is awesome for chat apps."
  ];

  // Randomly send a message back after 2 seconds
  setTimeout(() => {
    const randomText = responses[Math.floor(Math.random() * responses.length)];
    const newMessage = {
      id: Date.now() + 1, // unique ID
      text: randomText,
      sender: "bot",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    callback(newMessage);
  }, 2000);
};