import { useEffect } from "react";

const useTitle = (title) =>{
    useEffect(()=>{
        document.title=`Admin Panel | ${title}`
    })
}
export default useTitle;