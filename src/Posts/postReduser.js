
export const init={
  postData:{
    
    userId:"",
    title:"",
    body:"",
  },
  users:[]
}
//استیت ما یعنی پست دیتا و یوزرز در بالا
export const reduser = (state, action) => {
  switch (action.type) {
    case "changeUser":
      return {...state,users:action.payload};
    case "isUpdate":
      return {...state,postData:action.payload};
    case "setInputValue":
      return{...state,postData:{
        ...state.postData,[action.propName]:action.propName
      }}
      default:
        return state;
    }
  };