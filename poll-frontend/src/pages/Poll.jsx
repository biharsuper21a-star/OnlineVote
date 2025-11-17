import { useEffect, useContext } from "react";
import axios from "axios";
import io from "socket.io-client";
import { PollContext } from "../context/PollContext";
import { useParams } from "react-router-dom";

import { PieChart, Pie, Cell, Tooltip } from "recharts";

const socket = io("http://localhost:5000");
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#E91E63"];

export default function PollPage() {
  const { poll, setPoll } = useContext(PollContext);
  const { id: pollId } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:5000/poll/${pollId}`).then((res) => {
      setPoll(res.data);
    });

    socket.on("updateVotes", (updatedPoll) => {
      setPoll(updatedPoll);
    });

    return () => socket.off("updateVotes");
  }, [pollId]);

  const handleVote = (i) => {
    socket.emit("vote", { pollId, optionIndex: i });
  };

  if (!poll) return <p>Loading...</p>;

  const totalVotes = poll.options.reduce((a, b) => a + b.votes, 0);

  const chartData = poll.options.map((opt) => ({
    name: opt.text,
    value: opt.votes,
  }));

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold">{poll.question}</h1>

      {poll.options.map((opt, i) => (
        <button
          key={i}
          onClick={() => handleVote(i)}
          className="bg-blue-600 text-white w-full px-4 py-2 my-2 rounded"
        >
          {opt.text}
        </button>
      ))}

      <h2 className="text-xl font-semibold mt-6">Live Results</h2>

      {poll.options.map((opt, i) => {
        const percent = totalVotes ? ((opt.votes / totalVotes) * 100).toFixed(1) : 0;

        return (
          <div key={i} className="mb-3 mt-2">
            <p className="font-medium">{opt.text} — {opt.votes} votes ({percent}%)</p>
            <div className="w-full bg-gray-200 rounded h-4">
              <div
                className="bg-green-500 h-4 rounded"
                style={{ width: `${percent}%` }}
              ></div>
            </div>
          </div>
        );
      })}

      {/* LIVE PIE CHART */}
      <div className="mt-8 flex justify-center">
        <PieChart width={320} height={320}>
          <Pie
            data={chartData}
            dataKey="value"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {chartData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>
    </div>
  );
}
