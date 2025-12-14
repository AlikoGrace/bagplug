
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import Home from "./pages/dashboard/Home";

function App() {
  return <div>
    <Router>
      <Routes>
        <Route path='/' element={<Root/>} />
        <Route path='/login' element={<Login/>} />
        <Route path ='/signUp' element={<SignUp />} />
        <Route path='/dashboard' element={<Home/>} />
      </Routes>
    </Router>
  </div>;
}

export default App;
