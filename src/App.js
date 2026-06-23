import { BrowserRouter, Route, Routes } from "react-router-dom";
import './App.css';
import HomeView from "./views/HomeView";
import Subpage1 from "./views/Subpage1";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/sub1" element={<Subpage1 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
