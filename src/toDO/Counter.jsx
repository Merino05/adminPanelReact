//جهت آموزش ساخته شده
//UseReducer
//redux


import React, { use, useReducer } from "react";


//برای روش چهارم
// const reducer = (state, action) => {
    //   return state + action;
    // };
    
    const init = 0;
    const reducer = (state, action) => {
      switch (action) {
        case "increment":
          return state + 1;
        case "decrement":
          return state - 1;
        case "reset":
          return init;
        default:
          return state;
      }
    };
const Counter = () => {
  //روش اول برای تغییر استیت:
  // const [count, setCount] = useState(0);

  //روش چهارم که جای استفاده از استیت را میگیرد:
  //   const [count, dispatch] = useReducer(reducer, 0);

  const [count, dispatch] = useReducer(reducer, init);

  //روش دوم برای تغییر استیت با فانکشن:
  // const handleSetCount=()=>{
  //     setCount(count+1)
  // }

  //روش سوم با حفظ مقدار قبلی استیت و ایجاد تغییر در ان:
  // const handleSetCount=()=>{
  //     setCount((prevCount)=>{
  //         //action...
  //         return prevCount+1
  //     })

  // }

  //روش چهارم:
  //   const handleSetCount = () => {
  //     dispatch(1);
  //   };

  return (
    <div>
      {/* روش اول برای تغییر استیت: */}
      {/* <button className="btn btn-success" onClick={()=>setCount(count+1)}>count: {count}</button>  */}
      {/* روش دوم و سوم: */}
      {/* <button className="btn btn-success" onClick={handleSetCount}>count: {count}</button>  */}
      {/* روش چهارم */}
      {/* <button className="btn btn-success" onClick={handleSetCount}>count: {count}</button> */}
      <h1>{count}</h1>
      <button className="btn btn-success mx-1" onClick={() => dispatch("increment")}>
        +
      </button>
      <button className="btn btn-danger mx-1" onClick={() => dispatch("decrement")}>
        -
      </button>
      <button className="btn btn-info mx-1" onClick={() => dispatch("reset")}>
        reset
      </button>
    </div>
  );
};

export default Counter;
