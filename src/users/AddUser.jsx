import React, { useEffect, useState } from "react";
import { useParams, Outlet, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { jsAxios } from "../JpAxios";
const AddUser = () => {
  const { id } = useParams();
  const navigate = useNavigate();
    const [data,setData]=useState({
      name:"",
      username:"",
      email:""
    })

    useEffect(()=>{
      if(id){

        jsAxios.get(`/users/${id}`).then(res=>{
           setData({
             name: res.data.name,
             username: res.data.username,
             email: res.data.email,
           });
        })
      }
    },[])



    const handleAddUser=(e)=>{
      e.preventDefault();
      if(!id){
        jsAxios.post(`/users`,data).then(res=>{
          console.log(res)
        })

      }else{
        //دیتا در اینجا همون چیزیست که در استیت ها قرار دارد
        jsAxios.put(`/users/${id}`,data).then(res=>{
          console.log(res)
        })
      }
    }
  return (
    <div className="container">
      {/* برای بازگشت به یک صفحه (ادرس) قبل تر */}
      <button
        type="submit"
        className="btn btn-defaultbtn btn-primary text-white my-3 mx-0"
        onClick={() => {
          return navigate(-1);
        }}
      >
        Return
      </button>

      <div className="border p-3">
        <h2>{id ? "Edit User" : "Add User"}</h2>
        <form className="form-horizontal p-3" onSubmit={handleAddUser}>
          <div className="form-group">
            <label className="control-label col-sm-2" >
              Name:
            </label>
            <div className="col-sm-10">
              <input
                type="text"
                className="form-control m-2"
                id="name"
                placeholder="Enter Name"
                name="name"
                value={data.name}
                onChange={(e)=>setData({...data,name:e.target.value})}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="control-label col-sm-2" >
              Username:
            </label>
            <div className="col-sm-10">
              <input
                type="text"
                className="form-control m-2"
                id="username"
                placeholder="Enter Username"
                name="username"
                value={data.username}
                onChange={(e)=>setData({...data,username:e.target.value})}
              />
            </div>
          </div>
          <div className="form-group">
            <label className="control-label col-sm-2">
              Email:
            </label>
            <div className="col-sm-10">
              <input
                type="email"
                className="form-control m-2"
                id="email"
                placeholder="Enter email"
                name="email"
                value={data.email}
                onChange={(e)=>setData({...data,email:e.target.value})}
              />
            </div>
          </div>

          <div className="form-group">
            <div className="col-sm-offset-2 col-sm-10">
              <button
                type="submit"
                className="btn btn-defaultbtn btn-success text-white"
              >
                {id ? "Edit" : "Add"}
              </button>
            </div>
          </div>
        </form>
      </div>
      <Outlet/>
    </div>
  );
};
export default AddUser;
