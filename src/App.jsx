import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Tasks from "./pages/Tasks.jsx";
import Payment from "./pages/Payment.jsx";
import Policy from "./pages/Policy.jsx";
import { POLICIES } from "./pages/policies.js";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/tasks/:id" element={<Tasks />} />
        <Route path="/payment" element={<Payment />} />
        {Object.keys(POLICIES).map((slug) => (
          <Route key={slug} path={`/${slug}`} element={<Policy slug={slug} />} />
        ))}
        <Route path="*" element={<p className="p-10 text-center">Page not found.</p>} />
      </Routes>
    </Layout>
  );
}