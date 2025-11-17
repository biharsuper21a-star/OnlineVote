import { Routes, Route } from "react-router-dom";
import CreatePoll from "./pages/CreatePoll";
import PollPage from "./pages/Poll";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CreatePoll />} />
      <Route path="/create" element={<CreatePoll />} />
      <Route path="/poll/:id" element={<PollPage />} />
    </Routes>
  );
}
