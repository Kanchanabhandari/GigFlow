import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateJob from "./pages/CreateJob";
import JobList from "./pages/JobList";
import ProtectedRoute from "./components/ProtectedRoute";
import EditJob from "./pages/EditJob";
import JobDetails from "./pages/JobDetails"; // add this
import Footer from "./components/Footer";
import NotFound from "./pages/NotFound"; // ⭐ import

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/create-job" 
          element={
            <ProtectedRoute>
              <CreateJob />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/jobs" 
          element={
            <ProtectedRoute>
              <JobList />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/edit-job/:id" 
          element={
            <ProtectedRoute>
              <EditJob />
            </ProtectedRoute>
            } 
        />

        <Route 
          path="/job/:id" 
          element={
            <ProtectedRoute>
              <JobDetails />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<NotFound />} />

      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
