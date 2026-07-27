import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./pages/homepage";
import CreateNote from "./pages/createnote";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a]">

      <Navbar />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create-notes" element={<CreateNote />} />
        </Routes>
      </main>

      <Footer />

    </div>
  );
}