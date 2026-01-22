import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "../components/login/Login";
import Signup from "../components/signup/Signup";

const App = () => {
  const isAuthenticated = false; 
  return (
    <Router>
      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Login route */}
        <Route path="/login" element={<Login />} />
        {/* Signup route */}
        <Route path="/signup" element={<Signup />} />
        
        {/* Example protected route */}
        <Route 
          path="/dashboard" 
          element={
            isAuthenticated ? 
            <h1>Dashboard</h1> : 
            <Navigate to="/login" replace />
          } 
        />
        {/* Catch-all for 404 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
};

export default App;