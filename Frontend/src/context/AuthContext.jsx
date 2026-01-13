// import { createContext, useEffect, useState } from "react";
// import api from "../api/axios";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const login = async (email, password) => {
//     const res = await api.post("/auth/login", { email, password });
//     setUser(res.data);
//   };

//   const register = async (name, email, password) => {
//     const res = await api.post("/auth/register", { name, email, password });
//     setUser(res.data);
//   };

//   const logout = async () => {
//     await api.post("/auth/logout");
//     setUser(null);
//   };

//   const checkAuth = async () => {
//     try {
//       const res = await api.get("/auth/me");
//       setUser(res.data);
//     } catch {
//       setUser(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     checkAuth();
//   }, []);

//   return (
//     <AuthContext.Provider value={{ user, login, register, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


// import { createContext, useContext, useEffect, useState } from "react";
// import api from "../api/axios";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true); // true until auth checked

//   // Check if user is logged in on mount
//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         const res = await api.get("/auth/me"); // cookie sent automatically
//         setUser(res.data); // user object from backend
//       } catch (error) {
//         console.log(error);
//         setUser(null); // not logged in
//       } finally {
//         setLoading(false); // auth check done
//       }
//     };
//     checkAuth();
//   }, []);

//   const login = async (email, password) => {
//     setLoading(true);
//     try {
//       const _res = await api.post("/auth/login", { email, password });
//       // After login, call /me to get user data
//       const me = await api.get("/auth/me");
//       setUser(me.data);
//       return { success: true };
//     } catch (error) {
//       return { success: false, message: error.response?.data?.message || error.message };
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logout = async () => {
//     try {
//       // Optional: backend logout endpoint to clear cookie
//       setUser(null);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <AuthContext.Provider value={{ user, loading, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // Custom hook
// export const useAuth = () => useContext(AuthContext);

// src/context/AuthContext.jsx
// src/context/AuthContext.jsx
import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      await api.post("/auth/login", { email, password });
      const me = await api.get("/auth/me");
      setUser(me.data);
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext; // export context only, not hook

