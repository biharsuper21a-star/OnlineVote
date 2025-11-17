import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreatePoll() {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const navigate = useNavigate();

  const addOption = () => setOptions([...options, ""]);

  const updateOption = (i, value) => {
    const newOptions = [...options];
    newOptions[i] = value;
    setOptions(newOptions);
  };

  const createPoll = async () => {
    const cleanOptions = options.filter((o) => o.trim() !== "").map((o) => ({ text: o }));

    const res = await axios.post("http://localhost:5000/poll/create", {
      question,
      options: cleanOptions,
    });

    navigate(`/poll/${res.data._id}`);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create a Poll</h1>

      <input
        type="text"
        placeholder="Poll question..."
        className="w-full border p-2 rounded mb-4"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <h2 className="font-semibold mb-2">Options:</h2>

      {options.map((opt, i) => (
        <input
          key={i}
          type="text"
          placeholder={`Option ${i + 1}`}
          className="w-full border p-2 rounded mb-2"
          value={opt}
          onChange={(e) => updateOption(i, e.target.value)}
        />
      ))}

      <button
        onClick={addOption}
        className="bg-gray-700 text-white px-4 py-2 rounded mt-2"
      >
        + Add Option
      </button>

      <button
        onClick={createPoll}
        className="bg-blue-600 text-white w-full px-4 py-2 rounded mt-6"
      >
        Create Poll
      </button>
    </div>
  );
}
