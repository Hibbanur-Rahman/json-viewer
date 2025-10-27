import Login from "./views/login/login";
import MainLayout from "./layout/mainLayout";
import NotFoundPage from "./views/404";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";


function App() {

  return (
    <div className="w-full">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/*" element={<MainLayout />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Toaster />
    </div>
  );
}

export default App;
