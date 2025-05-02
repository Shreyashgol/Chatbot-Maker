"use client";
import { getChatbotByName } from "@/services/getChatbotbyName";
import { useParams } from "next/navigation";
import React, { useState, useEffect } from "react";
import { getToken } from "@/helpers/auth";
import { askGemini } from "@/services/ai";
import "./chatbot.css"

function Page() {
  const { name: chatBotName } = useParams();
  const [botDetails, setBotDetails] = useState({
    name: "",
    context: "",
  });
  const [message, setMessage] = useState("");


  useEffect(() => {
    if (!chatBotName) return;
    const token = getToken();

    getChatbotByName({ token, name: chatBotName }).then((data) => {
      setBotDetails({ ...data });
      console.log(data);
    });
  }, [chatBotName]);

  const handleSend = async () => {
    const response = await askGemini({
      text: message,
      context: botDetails.context,
    });
    const data = await response.json();
    const botMesssage = data.response.candidates[0].content.parts[0].text;
    console.log(botMesssage);
  };
  return (
    <div className="container">
      <h1>{chatBotName}</h1>
      <h1>{botDetails.context}</h1>

      <input type="text" id="main"></input>

      <button type="text" onClick={handleSend}>
        Send
      </button>
    </div>
  );
}

export default Page;
