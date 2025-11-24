import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import RegistrationForm from "./pages/registrationForm"
import Success from "./pages/success";
import Login from "./pages/login";
import Users from "./pages/users";
import Home from "./pages/home";

function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registration-form" element={<RegistrationForm />} />
          <Route path="/success" element={<Success />} />
          <Route path="/admin-login" element={<Login />} />
          <Route path="/admin/users" element={<Users />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
