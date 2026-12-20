import { Route, Routes } from "react-router";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import Interviews from "./pages/Interviews";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";

const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Shared navigation stays visible while the page content changes. */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/interviews" element={<Interviews />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route
          path="*"
          element={
            <main className="flex-1 bg-slate-50 px-4 py-16 text-center">
              <h1 className="text-3xl font-bold text-slate-900">
                Page not found
              </h1>
              <p className="mt-2 text-slate-500">
                The page you requested does not exist.
              </p>
            </main>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
