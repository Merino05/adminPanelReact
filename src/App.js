import React, { useEffect, useState } from "react";
import Sidebare from "./sidebar";
import Content from "./content";
import { MainContext } from "./contexts/MainContext";
import { BrowserRouter } from "react-router-dom";
// import Portal from "./Portal";

const App = () => {
  const [showMenu, setShowMenu] = useState(false);
  useEffect(()=>{
    if(window.innerWidth>700){setShowMenu(true)}
    else{setShowMenu(false)}
  },[])
  return (
    <BrowserRouter>
    <div className="containerr">
    
      {/* {یک کانتکس را در اختیار این کامپوننت ها قرار دادیم} */}
      <MainContext.Provider value={{showMenu,setShowMenu}}>
      {/* <Portal/> */}
      {/* نیازی به استفاده از پورتال نشده */}
      
      <Sidebare />
      <Content />
      </MainContext.Provider>
    </div>
    </BrowserRouter>
  )
}

export default App;
