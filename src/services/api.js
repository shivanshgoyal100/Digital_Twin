import axios from "axios";

export const askQuestion = async (question) => {

  const response = await axios.post(
    "http://127.0.0.1:8000/chat",
    {
      question
    }
  );

  return response.data;
};