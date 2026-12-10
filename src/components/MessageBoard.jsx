import { useState } from "react";

function MessageBoard() {
  const [messages, setMessages] = useState(["Hello all! This is our first message.",]);
  const [newMessage, setNewMessage] = useState("");

  function handleSubmit() {
    const message = newMessage.trim();

    if (message === "") return;

    setMessages((currentMessages) => [...currentMessages, message]);
    setNewMessage("");
  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleSubmit}>Submit</button>
      </div>
      <div className="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button
              className="delete-button"
              onClick={() =>
                setMessages((currentMessages) =>
                  currentMessages.filter((_, i) => i !== index)
                )
              }
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MessageBoard;
