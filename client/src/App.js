import "./App.css";
import { RiSendPlaneFill } from "react-icons/ri";
import { BsPersonCircle } from "react-icons/bs";
import ChatGPTsvg from "./chatgpt-icon-svg.svg";
import { useEffect, useState } from "react";

const App = () => {
  // State hooks
  const [prompt, setPrompt] = useState("");
  const [conversation, setConversation] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log(conversation);
  }, [conversation]);

  // Handle form submit
  const handleQuerySubmit = (event) => {
    event.preventDefault();
    setLoading(true);

    // Add user query to conversation
    setConversation((prevData) => [
      ...prevData,
      { type: "query", text: prompt },
    ]);

    const temp = prompt;
    setPrompt(""); // clear input
    getResponseFromServer(temp);
  };

  // Fetch response from backend
  const getResponseFromServer = async (temp) => {
    try {
      const response = await fetch("http://localhost:5000", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: temp }),
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      const responseData = await response.json();

      // Add AI response to conversation
      if (responseData.res) {
        setConversation((prevData) => [
          ...prevData,
          { type: "response", text: responseData.res },
        ]);
      } else {
        setConversation((prevData) => [
          ...prevData,
          {
            type: "response",
            text: responseData.error || "Something Went Wrong!",
          },
        ]);
      }

      setLoading(false);
    } catch (error) {
      console.error(error);
      setConversation((prevData) => [
        ...prevData,
        { type: "response", text: "Something Went Wrong!" },
      ]);
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>ChatGPT Clone</h1>

      <div className="conversation-container">
        {/* Initial message */}
        {conversation.length === 0 && (
          <div className="conversation-reponse query-container">
            <img src={ChatGPTsvg} alt="ChatGPT Icon" />
            <p>Ask Me Anything ....</p>
          </div>
        )}

        {/* Conversation history */}
        {conversation.map((obj, index) =>
          obj.type === "query" ? (
            <div key={index} className="conversation-query query-container">
              <BsPersonCircle />
              <p>{obj.text}</p>
            </div>
          ) : (
            <div key={index} className="conversation-reponse query-container">
              <img src={ChatGPTsvg} alt="ChatGPT Icon" />
              <p>{obj.text}</p>
            </div>
          )
        )}

        {/* Loading indicator */}
        {loading && (
          <div className="conversation-reponse query-container">
            <img src={ChatGPTsvg} alt="ChatGPT Icon" />
            <p>.........</p>
          </div>
        )}
      </div>

      {/* Input form */}
      <form className="app-input-container" onSubmit={handleQuerySubmit}>
        <input
          type="text"
          required
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button type="submit" disabled={!prompt || loading}>
          <RiSendPlaneFill />
        </button>
      </form>
    </div>
  );
};

export default App;


