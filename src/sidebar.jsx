import React, { useContext } from "react";
import { MainContext } from "./contexts/MainContext";
import { NavLink } from "react-router-dom";
// import { Link } from "react-router-dom";

const Sidebare = () => {
  const { showMenu, setShowMenu } = useContext(MainContext);

  return (
    <div
      className="side"
      style={showMenu ? { display: "block" } : { display: "none" }}
    >
      <div
        className="sidebar"
        style={showMenu ? { display: "block" } : { display: "none" }}
      >
        {/* <Link className="active" href="#home">
          Home
        </Link>
        <Link to="/News">News</Link>
        <Link to="/Users">Users</Link>
         */}

        {/* این تگ میگه وقتی استایل فعال بهش بده که داخل اون صفحه باشه */}
        <NavLink to="/">Home</NavLink>
        <NavLink to="/News">News</NavLink>
        <NavLink to="/Users">Users</NavLink>
        {/* میتونیم خودمون استایل بدیم بدون استفاده از بوت استرپ */}
        {/* <NavLink to="/" style={({isActive})=>{return isActive? {background:'blue',color:'black'}: {}}}>Home</NavLink>
        <NavLink to="/" className={({isActive})=>{return isActive? "active": ""}}>Home</NavLink> */}
        <NavLink to="/Posts">Posts</NavLink>
      </div>
    </div>
  );
};
export default Sidebare;
