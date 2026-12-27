
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import DashboardPage from "./features/dashboard/DashboardPage";
import ImageToPdfPage from "./features/converter/pages/ImageToPdfPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/image-to-pdf" element={<ImageToPdfPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
