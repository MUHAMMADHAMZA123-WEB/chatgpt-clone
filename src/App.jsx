import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  // Try to load username & email from localStorage
  const storedUsername = localStorage.getItem("username") || "";
  const storedEmail = localStorage.getItem("email") || "";

  const [isLoggedIn, setIsLoggedIn] = useState(!!storedUsername && !!storedEmail);
  const [username, setUsername] = useState(storedUsername);
  const [email, setEmail] = useState(storedEmail);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Fake AI responses
  const fakeAIResponse = (userText) => {
    const responses = [
      "Sure! I can help you with that.",
      "Interesting question! Let me think...",
      "I’m here to assist you with anything.",
      "Got it! Here's some information.",
      "Can you clarify that a bit more?"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim()) {
      alert("Please enter both name and email.");
      return;
    }
    // Simple email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Save to localStorage
    localStorage.setItem("username", username);
    localStorage.setItem("email", email);

    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setEmail("");
    setMessages([]);
    localStorage.removeItem("username");
    localStorage.removeItem("email");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { text: input, isUser: true };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setInput("");

    // Fake API delay
    setTimeout(() => {
      const aiText = fakeAIResponse(input);
      setMessages((prev) => [...prev, { text: aiText, isUser: false }]);
      setIsLoading(false);
    }, 1000 + Math.random() * 1000);
  };

  if (!isLoggedIn) {
    // Login Page
    return (
      <div className="login-wrapper">
        <div className="login-box">
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    );
  }

  // Chat Page
  return (
    <div className="chat-wrapper">
      <div className="chat-header">
        ChatGPT Clone ({username})
        <button className="logout-button" onClick={handleLogout}>Logout</button>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="chat-empty">Start the conversation...</div>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`message ${msg.isUser ? "user-message" : "ai-message"}`}
          >
            {msg.text}
          </div>
        ))}
        {isLoading && <div className="message ai-message typing">Typing...</div>}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="chat-input-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="chat-input"
          disabled={isLoading}
        />
        <button type="submit" className="send-button" disabled={isLoading}>
          {isLoading ? "..." : "Send"}
        </button>
      </form>
    </div>
  );
}

export default App;
