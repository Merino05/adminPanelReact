import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate} from "react-router-dom";
import Swal from "sweetalert2";
import { jsAxios } from "../JpAxios";
import useTitle from "../Hooks/useTitle";

const Users = (props) => {
  useTitle("Users");
  // const {Confirm,Alert}=props;
  const navigate = useNavigate();
  //همه اون کاربر ها ذخیره شدند در یک استیت برای اینکه جست وجو انها را تغییر ندهد
  const [users, setUsers] = useState([]);
  //کاربر ها برای جست و جو تغییر میکنند
  const[mainUsers,setMainUsers]=useState([]);
  ///از متد then استفاده میکنیم
  //چون میخوایم منتظر گرفتن اطلاعات نمونه و باقی کد ها قابل اجرا باشه
  useEffect(() => {
    jsAxios
      .get("/Users")
      .then((res) => {
        setUsers(res.data);
        setMainUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  ///sreachbox
  const handleSearch=(e)=>{
    setUsers(mainUsers.filter((u)=>u.name.includes(e.target.value)))
    // console.log(e.target.value)
  }


//render-props(for sweetalert"HOC"):

/*
    const handleDelete=async (itemId)=>{
    if(await Confirm(`Are you sure to delete ${itemId}?`)){
      axios({
       url: `https://jsonplaceholder.typicode.com/users/${itemId}`,
            method: "DELETE",
          }).then(res => {
            if (res.status === 200) {
              const newUsers = users.filter((u) => u.id !== itemId);
              setUsers(newUsers);
              Alert("Your user has been deleted.")}else{
                 Alert("Your imaginary user is safe")}
              })
      }else{
        Alert("Cancelled","info")
      }
  }
      */
  //---------------------------------sweetallert

  
  const handleDelete = (itemId) => {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success mx-1",
        cancelButton: "btn btn-danger mx-1",
      },
      buttonsStyling: false,
    });
    swalWithBootstrapButtons
      .fire({
        title: `Are you sure to delete ${itemId}?`,
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          axios({
            url: `https://jsonplaceholder.typicode.com/users/${itemId}`,
            method: "DELETE",
          }).then((res) => {
            if (res.status === 200) {
              //چون از سرور ما به طور واقعی پاک نمیشه و با رفرش صفحه موارد پاک شده بر میگرده یک فیلتر میزنیم:
              const newUsers = users.filter((u) => u.id !== itemId);
              setUsers(newUsers);

              swalWithBootstrapButtons.fire({
                title: "Deleted!",
                text: "Your user has been deleted.",
                icon: "success",
              });
            } else {
              swalWithBootstrapButtons.fire({
                title: "The operation encountered an error.",
                text: "The user you requested could not be deleted.",
                icon: "error",
              });
            }
          });
        } else if (
        
          result.dismiss === Swal.DismissReason.cancel
        ) {
          swalWithBootstrapButtons.Fire({
            title: "Cancelled",
            text: "Your imaginary user is safe :)",
            icon: "error",
          });
        }
      });
  }
  
  //-------------------------
  return (
    <div className="">
      <h4 className="">Users</h4>

      {/* table */}
      <div className="container">
        <h2>Table</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus
          ration
        </p>
        <div className="  d-flex flex-row justify-content-between align-items-center">

        <Link to="/Users/add">
          <button type="button" className="btn btn-success text-white fs-3 py-0">
          +
          </button>
        </Link>
        {/* search */}
        <div>
            <div className="col-sm-10">
              <input
               id="search"
                type="text"
                className="form-control m-2"
                placeholder="search..."
                onChange={handleSearch}
              />
            </div>
          </div>
        </div>
        {users.length ? (
          <table className="table ">
            <thead>
              <tr>
                <th>#</th>
                <th>Firstname</th>
                <th>Lastname</th>
                <th>Email</th>
                <th>Edit</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.username}</td>
                  <td>{u.email}</td>
                  <td>
                    <i
                      className="fa-solid fa-trash p-2"
                      onClick={() => handleDelete(u.id)}
                    ></i>
                    <i
                      className="fa-solid fa-pen-to-square p-2 "
                      onClick={() => {
                        return navigate(
                          `/Users/add/${u.id}`
                          //    {state:{
                          //   x:"fname",
                          //   y:"lname"
                          // }}
                        );
                      }}
                    ></i>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <h4 className=" p-3 text-center">Please wait...</h4>
        )}
      </div>
    </div>
  );
};
export default Users;
