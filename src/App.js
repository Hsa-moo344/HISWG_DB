import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/navbar";
import HomePage from "./components/HomePage";
import About from "./components/About";
import Login from "./components/login";
import PrivateRoute from "./components/PrivateRoute";
import HISWGMembers from "./components/HISWGMembers";
import Hiswgprofile from "./components/hiswgprofile";
import StaffFormEdit from "./components/staffformedit";

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

function App() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/login";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route element={<PrivateRoute />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/hiswgmembers" element={<HISWGMembers />} />
          <Route path="/hiswgprofile" element={<Hiswgprofile />} />
          <Route path="/staffformedit" element={<StaffFormEdit />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Login />} />
      </Routes>
    </>
  );
}

export default AppWrapper;
