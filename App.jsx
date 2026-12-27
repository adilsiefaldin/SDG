import "./components/layout/main-content.css";
import "./App.css";
//import lyout

import MasterLayout from "./components/MasterLayout";
import SimpleLayout from "./components/SimpleLayout";
//
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import NotFount from "./pages/NotFount";
import ProtectetRout from "./components/ProtectedRout";

import CourseDetails from "./pages/CourseDetails";

import Users from "./pages/Users";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>
      <Route element={<MasterLayout />}>
        <Route index element={<Home title="Home" />} />
        <Route path="courses" element={<Courses />} />
        <Route path="about" element={<About title="About" />} />
        <Route path="courses/:id" element={<CourseDetails />} />
        //
        <Route element={<ProtectetRout />}>
          <Route path="users" element={<Users />} />
          <Route path="Profile" element={<Profile />} />
        </Route>
        //
        <Route path="login" element={<Login />} />
      </Route>
      //
      <Route element={<SimpleLayout />}>
        <Route path="register" element={<Register />} />
        <Route path="*" element={<NotFount />} />
      </Route>
    </Routes>
  );
}
export default App;
