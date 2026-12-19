import { Route, Routes } from "react-router";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import Interviews from "./pages/Interviews";

const App = () => {
  return (
    <>
      {/* Shared navigation stays visible while the page content changes. */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/applications" element={<Applications />} />
        <Route path="/interviews" element={<Interviews />} />
        <Route
          path="*"
          element={
            <main className="min-h-screen bg-slate-50 px-4 py-16 text-center">
              <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
              <p className="mt-2 text-slate-500">The page you requested does not exist.</p>
            </main>
          }
        />
      </Routes>
    </>
  );
};

export default App;
