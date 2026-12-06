import { Routes, Route } from "react-router-dom";
import "./styles.css";
import { AppStateProvider } from "./AppState";
import Layout from "./components/Layout";
import Start from "./pages/Start";
import Upload from "./pages/Upload";
import Interview from "./pages/Interview";
import Review from "./pages/Review";
import Result from "./pages/Result";
import Home from "./pages/Home";
import ApiTest from "./pages/ApiTest";

export default function App() {
  return (
    <AppStateProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Start />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/interview" element={<Interview />} />
          <Route path="/review" element={<Review />} />
          <Route path="/result" element={<Result />} />
          <Route path="/home" element={<Home />} />
          <Route path="/api-test" element={<ApiTest />} />
        </Route>
      </Routes>
    </AppStateProvider>
  );
}