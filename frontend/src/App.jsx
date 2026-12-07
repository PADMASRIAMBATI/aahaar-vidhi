import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import api from "./api/axios";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import HowToUse from "./pages/HowToUse";
import InnerCoverIndex from "./pages/InnerCoverIndex";
import DayOneSpread from "./pages/DayOneSpread";
import DayTwoSpread from "./pages/DayTwoSpread";
import DayThreeSpread from "./pages/DayThreeSpread";
import DayFourSpread from "./pages/DayFourSpread";
import DayFiveSpread from "./pages/DayFiveSpread";
import AdminDashboard from "./pages/AdminDashboard";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function getStoredRole() {
  try {
    const user = JSON.parse(localStorage.getItem("av_user") || "{}");
    return user.role || "user";
  } catch {
    return "user";
  }
}

function ProtectedRoute({ children, requiredRole = "user" }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("av_token");
  const role = getStoredRole();

  useEffect(() => {
    if (!token) return;

    const interceptorId = api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem("av_token");
          localStorage.removeItem("av_user");
          navigate("/login", { replace: true });
        }
        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.response.eject(interceptorId);
    };
  }, [token, navigate]);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole === "admin" && role !== "admin") {
    return <Navigate to="/how-to-use" replace />;
  }

  if (requiredRole === "user" && role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  return children;
}

function PublicOnlyRoute({ children }) {
  const token = localStorage.getItem("av_token");
  if (!token) return children;
  return getStoredRole() === "admin" ? (
    <Navigate to="/admin" replace />
  ) : (
    <Navigate to="/how-to-use" replace />
  );
}

export default function App() {
  const token = localStorage.getItem("av_token");
  const role = getStoredRole();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            !token ? (
              <Navigate to="/login" replace />
            ) : role === "admin" ? (
              <Navigate to="/admin" replace />
            ) : (
              <Navigate to="/how-to-use" replace />
            )
          }
        />
        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <Register />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <Login />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/forgot-password"
          element={
            <PublicOnlyRoute>
              <ForgotPassword />
            </PublicOnlyRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/how-to-use"
          element={
            <ProtectedRoute requiredRole="user">
              <HowToUse />
            </ProtectedRoute>
          }
        />
        <Route
          path="/workbook-index"
          element={
            <ProtectedRoute requiredRole="user">
              <InnerCoverIndex />
            </ProtectedRoute>
          }
        />
        <Route
          path="/day/1"
          element={
            <ProtectedRoute requiredRole="user">
              <DayOneSpread />
            </ProtectedRoute>
          }
        />
        <Route
          path="/day/2"
          element={
            <ProtectedRoute requiredRole="user">
              <DayTwoSpread />
            </ProtectedRoute>
          }
        />
        <Route
          path="/day/3"
          element={
            <ProtectedRoute requiredRole="user">
              <DayThreeSpread />
            </ProtectedRoute>
          }
        />
        <Route
          path="/day/4"
          element={
            <ProtectedRoute requiredRole="user">
              <DayFourSpread />
            </ProtectedRoute>
          }
        />
        <Route
          path="/day/5"
          element={
            <ProtectedRoute requiredRole="user">
              <DayFiveSpread />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}










// import { useEffect } from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate,
//   useNavigate,
//   useLocation,
// } from "react-router-dom";
// import api from "./api/axios";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import HowToUse from "./pages/HowToUse";
// import InnerCoverIndex from "./pages/InnerCoverIndex";
// import DayOneSpread from "./pages/DayOneSpread";
// import DayTwoSpread from "./pages/DayTwoSpread";
// import DayThreeSpread from "./pages/DayThreeSpread";
// import DayFourSpread from "./pages/DayFourSpread";
// import DayFiveSpread from "./pages/DayFiveSpread";
// import AdminDashboard from "./pages/AdminDashboard";

// const DAY_UNLOCK_DATES = {
//   1: "2026-12-08",
//   2: "2026-12-09",
//   3: "2026-12-10",
//   4: "2026-12-11",
//   5: "2026-12-12",
// };

// function getTodayIstIso() {
//   return new Intl.DateTimeFormat("en-CA", {
//     timeZone: "Asia/Kolkata",
//     year: "numeric",
//     month: "2-digit",
//     day: "2-digit",
//   }).format(new Date());
// }

// function isDayUnlocked(dayNum) {
//   const unlockDate = DAY_UNLOCK_DATES[dayNum];
//   if (!unlockDate) return true;
//   return getTodayIstIso() >= unlockDate;
// }

// function ScrollToTop() {
//   const { pathname } = useLocation();

//   useEffect(() => {
//     window.scrollTo({ top: 0, left: 0, behavior: "instant" });
//   }, [pathname]);

//   return null;
// }

// function getStoredRole() {
//   try {
//     const user = JSON.parse(localStorage.getItem("av_user") || "{}");
//     return user.role || "user";
//   } catch {
//     return "user";
//   }
// }

// function ProtectedRoute({ children, requiredRole = "user", day = null }) {
//   const navigate = useNavigate();
//   const token = localStorage.getItem("av_token");
//   const role = getStoredRole();

//   useEffect(() => {
//     if (!token) return;

//     const interceptorId = api.interceptors.response.use(
//       (response) => response,
//       (error) => {
//         if (error.response?.status === 401) {
//           localStorage.removeItem("av_token");
//           localStorage.removeItem("av_user");
//           navigate("/login", { replace: true });
//         }
//         return Promise.reject(error);
//       }
//     );

//     return () => {
//       api.interceptors.response.eject(interceptorId);
//     };
//   }, [token, navigate]);

//   if (!token) {
//     return <Navigate to="/login" replace />;
//   }

//   if (requiredRole === "admin" && role !== "admin") {
//     return <Navigate to="/how-to-use" replace />;
//   }

//   if (requiredRole === "user" && role === "admin") {
//     return <Navigate to="/admin" replace />;
//   }

//   if (day !== null && !isDayUnlocked(day)) {
//     return <Navigate to="/workbook-index" replace />;
//   }

//   return children;
// }

// function PublicOnlyRoute({ children }) {
//   const token = localStorage.getItem("av_token");
//   if (!token) return children;
//   return getStoredRole() === "admin" ? (
//     <Navigate to="/admin" replace />
//   ) : (
//     <Navigate to="/how-to-use" replace />
//   );
// }

// export default function App() {
//   const token = localStorage.getItem("av_token");
//   const role = getStoredRole();

//   return (
//     <BrowserRouter>
//       <ScrollToTop />
//       <Routes>
//         <Route
//           path="/"
//           element={
//             !token ? (
//               <Navigate to="/login" replace />
//             ) : role === "admin" ? (
//               <Navigate to="/admin" replace />
//             ) : (
//               <Navigate to="/how-to-use" replace />
//             )
//           }
//         />
//         <Route
//           path="/register"
//           element={
//             <PublicOnlyRoute>
//               <Register />
//             </PublicOnlyRoute>
//           }
//         />
//         <Route
//           path="/login"
//           element={
//             <PublicOnlyRoute>
//               <Login />
//             </PublicOnlyRoute>
//           }
//         />
//         <Route
//           path="/admin"
//           element={
//             <ProtectedRoute requiredRole="admin">
//               <AdminDashboard />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/how-to-use"
//           element={
//             <ProtectedRoute requiredRole="user">
//               <HowToUse />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/workbook-index"
//           element={
//             <ProtectedRoute requiredRole="user">
//               <InnerCoverIndex />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/day/1"
//           element={
//             <ProtectedRoute requiredRole="user" day={1}>
//               <DayOneSpread />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/day/2"
//           element={
//             <ProtectedRoute requiredRole="user" day={2}>
//               <DayTwoSpread />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/day/3"
//           element={
//             <ProtectedRoute requiredRole="user" day={3}>
//               <DayThreeSpread />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/day/4"
//           element={
//             <ProtectedRoute requiredRole="user" day={4}>
//               <DayFourSpread />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/day/5"
//           element={
//             <ProtectedRoute requiredRole="user" day={5}>
//               <DayFiveSpread />
//             </ProtectedRoute>
//           }
//         />
//         <Route path="*" element={<Navigate to="/login" replace />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }