// import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/useAuth";


// const ProtectedRoute = ({ children }) => {
//   const { user, loading } = useAuth();

//   if (loading) return <p>Loading...</p>;
//   if (!user) return <Navigate to="/login" />;

//   return children;
// };

// export default ProtectedRoute;


// import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/useAuth";

// const ProtectedRoute = ({ children }) => {
//   const { user, loading } = useAuth();

//   // Wait until auth check completes
//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-screen">
//         <p className="text-gray-500 text-lg">Checking authentication...</p>
//       </div>
//     );
//   }

//   // Redirect if not logged in
//   if (!user) return <Navigate to="/login" />;

//   // Render children if logged in
//   return children;
// };

// export default ProtectedRoute;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
// import ProtectedRoute from "./components/ProtectedRoute";
import Gigs from "../pages/Gigs";
import Login from "../pages/Login";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/gigs"
            element={
            //   <ProtectedRoute>
                <Gigs />
            //   </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

