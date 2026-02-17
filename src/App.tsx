import Home from "./components/Home";
import Footer from "./components/Footer";
import NavBar from "./components/NavBar";
import NewsList from "./components/NewsList";
import TaskComponent from "./components/TaskComponent";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from "react";

function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("theme") as "light" | "dark") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <NavBar theme={theme} toggleTheme={() =>
        setTheme(theme === "light" ? "dark" : "light")
      } />
      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<TaskComponent />} />
          <Route path="/news" element={<NewsList />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
