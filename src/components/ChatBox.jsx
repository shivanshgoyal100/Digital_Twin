import { useState } from "react";
import { askQuestion } from "../services/api";
import Message from "./Message";
import VoiceInput from "./VoiceInput";
import speak from "./VoiceOutput";

export default function ChatBox() {

  const [question, setQuestion] =
    useState("");

  const [messages, setMessages] =
    useState([]);

  const sendMessage = async () => {

    if (!question) return;

    const userMsg = {
      role: "user",
      text: question
    };

    setMessages(prev => [
      ...prev,
      userMsg
    ]);

    const response =
      await askQuestion(question);

    const answer =
      response.answer.answer;

    const botMsg = {
      role: "bot",
      text: answer
    };

    setMessages(prev => [
      ...prev,
      botMsg
    ]);

    speak(answer);

    setQuestion("");
  };

  return (
    <div>

      <div className="chat-window">

        {messages.map((msg, i) => (
          <Message
            key={i}
            role={msg.role}
            text={msg.text}
          />
        ))}

      </div>

      <input
        value={question}
        onChange={(e) =>
          setQuestion(e.target.value)
        }
        placeholder="Ask Donald Knuth..."
      />

      <button onClick={sendMessage}>
        Send
      </button>

      <VoiceInput
        setQuestion={setQuestion}
      />

    </div>
  );
}