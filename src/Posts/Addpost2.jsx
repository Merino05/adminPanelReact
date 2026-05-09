import React, { useEffect, useReducer, useState } from "react";
import { useParams, Outlet, useNavigate, useLocation, data } from "react-router-dom";
import axios from "axios";
import { jsAxios } from "../JpAxios";
import { type } from "@testing-library/user-event/dist/type";
import { init, reduser } from "./postReduser";



const AddPosts = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [data, dispatch] = useReducer(reduser,init);

    useEffect(() => {
        jsAxios
          .get("/Users")
          .then((res) => {
            dispatch({
              type:"changeUser",
              payload:res.data
            })
          })
          .catch((err) => {
            console.log(err);
          });
      }, []);


    useEffect(()=>{

        if(id){

        jsAxios.get(`/posts/${id}`).then(res=>{
           dispatch({
             type:"isUpdate",
              payload:res.data
           })
        })
      }
    },[])
//مقداری بده و بگو میخوای کدوم پراپرتی از ابجکت مارو تغییر بدی
//هرموقع مقادیر اینپوت های تغییر کنه میخوایم یکی از ابجکت هارو تغییر بدیم
//propNameبه ما میگه کدوم قراره ویرایش بشه :
 const setInputValues=(e,propName)=>{
  dispatch({
    type:"setInputValue",
    propName:propName,
    propValue:e.target.value
  })
 }

    const handleAddPost=(e)=>{
      e.preventDefault();
      if(!id){
        jsAxios.post(`/posts`,data.postData).then(res=>{
          console.log(res)
        })

      }else{
        //دیتا در اینجا همون چیزیست که در استیت ها قرار دارد
        jsAxios.put(`/posts/${id}`,data.postData).then(res=>{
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

      <div className="border p-3 w-100 ">
        <h2>{id ? "Edit Post" : "Add Post"}</h2>
        <form className="form-horizontal p-3 w-100" onSubmit={handleAddPost}>
          <div className="form-group">
            <label className="control-label col-sm-2" >
              User name:
            </label>
            <select className=" form-control m-2 w-100" value={data.postData.userId} onChange={(e)=>setInputValues(e,"userId")}>
              <option value="">Select user</option>
              {
                data.users.map(u=>(
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))
              }
            </select>
          </div>
          <div className="form-group">
            <label className="control-label col-sm-2" >
              Title:
            </label>
            <div className="">
              <input
                type="text"
                className="form-control m-2 w-100"
                id="name"
                placeholder="Enter Name"
                name="name"
                value={data.postData.title}
                onChange={(e)=>setInputValues(e,"title")}
                
              />
            </div>
          </div>
          <div className="form-group ">
            <label className="control-label col-sm-2" >
              Body:
            </label>
            <div className="">
              <textarea
                type="text"
                className="form-control m-2 w-100"
                id="username"
                placeholder="Enter Username"
                name="username"
                value={data.postData.body}
                onChange={(e)=>setInputValues(e,"body")}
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
export default AddPosts;
