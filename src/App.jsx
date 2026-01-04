import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faScissors,
  faSignOutAlt,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";

// Páginas
import LandingPage from "./pages/landing/LandingPage";
import Auth from "./pages/Auth";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import BarberAgenda from "./pages/admin/BarberAgenda";
import AdminPanel from "./pages/admin/AdminPanel";
import AdminAgenda from "./pages/admin/AdminAgenda";
import AdminSettings from "./pages/admin/AdminSettings";
import BarberDashboard from "./pages/barbers";
import TodayView from "./pages/barbers/TodayView";
import AgendaView from "./pages/barbers/AgendaView";
import BalanceView from "./pages/barbers/BalanceView";
import ProfileView from "./pages/barbers/ProfileView";
import ClienteAppView from "./pages/clients/ClienteAppView";

// --- SUBCOMPONENTE HEADER ---
// Se extrae para poder usar useLocation() y decidir si se muestra o no
const Navigation = ({ user, handleLogout }) => {
  const location = useLocation();

  // Rutas donde el Header DEBE estar oculto
  const blacklistedRoutes = ["/", "/auth"];
  const isHidden = blacklistedRoutes.includes(location.pathname);

  if (!user || isHidden) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] bg-surface/80 backdrop-blur-xl border-b border-main px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="bg-primary/10 w-8 h-8 rounded flex items-center justify-center border border-primary/20">
          <FontAwesomeIcon icon={faScissors} className="text-primary text-sm" />
        </div>
        <span className="font-black text-xl italic tracking-tighter uppercase">
          Barber<span className="text-primary">Pro</span>
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-main">
          <FontAwesomeIcon icon={faUserCircle} className="text-primary" />
          <span className="text-[10px] font-black uppercase tracking-wider">
            {user.name?.split(" ")[0]}
          </span>
          <span className="bg-primary/20 text-primary text-[8px] px-2 py-0.5 rounded-full font-black uppercase">
            {user.role}
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="text-error/80 hover:text-error transition-all hover:scale-110 p-2"
        >
          <FontAwesomeIcon icon={faSignOutAlt} />
        </button>
      </div>
    </header>
  );
};

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("barberUser");
    if (savedUser) setUser(JSON.parse(savedUser));
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("barberUser", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("barberUser");
  };

  if (loading)
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center text-primary italic">
        <FontAwesomeIcon
          icon={faScissors}
          size="3x"
          className="animate-bounce mb-4"
        />
        <p className="font-black tracking-widest uppercase animate-pulse text-xs">
          Cargando Sistema...
        </p>
      </div>
    );

  return (
    <Router>
      <div className="min-h-screen bg-bg text-text-main flex flex-col font-sans">
        <Navigation user={user} handleLogout={handleLogout} />

        {/* Quitamos el pt-16 global para que la landing y auth ocupen toda la pantalla */}
        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<LandingPage />} />

            <Route
              path="/auth"
              element={
                user ? (
                  <Navigate
                    to={
                      user.role === "admin"
                        ? "/admin"
                        : user.role === "barber"
                        ? "/barber"
                        : "/me"
                    }
                  />
                ) : (
                  <Auth onLogin={handleLogin} />
                )
              }
            />

            {/* En las rutas privadas, añadimos un div con pt-16 para que el contenido no quede debajo del header */}
            <Route
              path="/book"
              element={
                <ProtectedRoute user={user} role="client">
                  <div className="pt-16">
                    <BookAppointment user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/me"
              element={
                <ProtectedRoute user={user} role="client">
                  <div className="pt-16">
                    <ClienteAppView user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/appointments"
              element={
                <ProtectedRoute user={user}>
                  <div className="pt-16">
                    <MyAppointments user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/barber"
              element={
                <ProtectedRoute user={user} roles={["barber"]}>
                  <div className="pt-16">
                    <TodayView user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/barber/agenda"
              element={
                <ProtectedRoute user={user} roles={["barber", "admin"]}>
                  <div className="pt-16">
                    <AgendaView user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/barber/balance"
              element={
                <ProtectedRoute user={user} roles={["barber"]}>
                  <div className="pt-16">
                    <BalanceView user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/barber/profile"
              element={
                <ProtectedRoute user={user} roles={["barber"]}>
                  <div className="pt-16">
                    <ProfileView user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute user={user} role="admin">
                  <div className="pt-16">
                    <AdminPanel user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/agenda"
              element={
                <ProtectedRoute user={user} roles={["admin"]}>
                  <div className="pt-16">
                    <AdminAgenda user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/agenda"
              element={
                <ProtectedRoute user={user} roles={["admin"]}>
                  <div className="pt-16">
                    <AdminAgenda user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/settings"
              element={
                <ProtectedRoute user={user} roles={["admin"]}>
                  <div className="pt-16">
                    <AdminSettings user={user} />
                  </div>
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

const ProtectedRoute = ({ user, role, roles, children }) => {
  if (!user) return <Navigate to="/auth" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return children;
};

export default App;
