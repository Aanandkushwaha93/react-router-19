import { Link, Navigate, Route, Routes } from "react-router"
import Home from "./Home"
import About from "./About"
import Login from "./Login"
import Navbar from "./Navbar"
import PageNotFound from "./PageNotFound"
import College from "./College"
import Department from "./Department"
import Details from "./Details"
import Student from "./Student"
import Users from "./Users"
import UserDetails from "./UserDetails"
import './App.css'
import UserList from "./UserList"
import UserAdd from "./UserAdd"
import UserEdit from "./UserEdit"
import UseAPI from "./UseAPI"

function App() {
  return (
    <>

      <Routes>
        <Route element={<Navbar />}>
          <Route path="/" element={<Home />} />
          <Route path="/use" element={<UseAPI />} />
          <Route path="/user">
            <Route path="/user/about" element={<About />} />
            <Route path="/user/login" element={<Login />} />
            <Route path="/user/list" element={<UserList/>}/>
            <Route path="/user/edit/:id" element={<UserEdit/>}/>
            <Route path="/user/add" element={<UserAdd/>}/>
            {/* <Route path="/user" element={<Users />} /> */}
            {/* Optional segment */}
            <Route path="/user/list?" element={<Users />} />
            {/* <Route path="/user/:id" element={<UserDetails />} /> */}
            <Route path="/user/:id/:name?" element={<UserDetails />} />
          </Route>
        </Route>

        <Route path="/*" element={<PageNotFound />} />
        {/* <Route path="/*" element={<Navigate to={'/'} />} /> */}
        {/* Nested Routing */}
        <Route path="/college" element={<College />}>
          <Route index element={<Student />} />
          <Route path="department" element={<Department />} />
          <Route path="detail" element={<Details />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
