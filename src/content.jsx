import React, { useContext, useEffect, useState } from "react";
import { MainContext } from "./contexts/MainContext";
import { Route, Routes } from "react-router-dom";
import Users from "./users/User";
import Posts from "./Posts/Posts";
import News from "./News/News";
import AddUser from "./users/AddUser";
import EditUsers from "./users/EditUser";
import WithAlert from "./HOC/WithAlert";
import AddPosts from "./Posts/Addpost2";
//import components here

const Content = () => {
  const { showMenu, setShowMenu } = useContext(MainContext);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 700);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 700);
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("resize", setShowMenu(true));

    // Cleanup when component unmounts
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isSmallScreen]);

  const handleShowMenu = () => {
    if (isSmallScreen) {
      setShowMenu(!showMenu);
    } else {
      setShowMenu(true);
    }
  };
  const handleCloseMenu = () => {
    if (isSmallScreen) {
      if (!showMenu) return; // اگر showMenu برابر false بود، هیچ کاری نکن
      setShowMenu(false);
    }
  };
  return (
    <div className="content">
      <i className="fa-solid fa-bars i" onClick={handleShowMenu}></i>
      {/* Page content */}
      <div className="content" onClick={handleCloseMenu}>
        {/* compnents */}
        <div>
          <Routes>
            <Route path="/Users" element={<Users />} />
            {/* <Route path="/Users" element={
              < WithAlert render={(Confirm,Alert)=><Users Confirm={Confirm} Alert={Alert}/>}/>
            }/> */}
            <Route path="/Users/add" element={<AddUser />}>
              <Route path=":id" element={<EditUsers />} />
            </Route>
            <Route path="/News" element={<News />} />
            {/* اگر صفحه ای برای نمایش وجود نداشت این کامپوننت زیر نمایش داده شود*/}
            {/* <Routes path="*" element={<Users/>}/> */}
            {/* میتونه ارور 404 باشه */}
            <Route path="/Posts" element={<Posts />}/>
            <Route path="/posts/Add" element={<AddPosts />} >
            <Route path=":id"/>
            </Route>
            
          </Routes>
        </div>
      </div>
    </div>
  );
};
export default Content;
