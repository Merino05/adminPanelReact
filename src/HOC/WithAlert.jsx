import React from "react";
import Swal from "sweetalert2";

const WithAlert=(props)=>{
    const Confirm=(message)=>{
      return Swal({
        title: `Delete item`,
        text: message,
        icon: "warning",
        showCancelButton: true,
        bottons: ["Yes, delete it!", "No, cancel!"],
        dangerMode: true,
      });
    }
    const Alert=(message,icon)=>{
        return Swal(message, {
          icon: icon,
          buttons: "ok",
        });
       
    }
    return (
      <>
      {props.render(Confirm,Alert)}
      </>
    )
}

export default WithAlert;