import React, { useEffect, useState } from "react";
import { useParams, Outlet, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { jsAxios } from "../JpAxios";
const AddPosts = () => {
  const { id } = useParams();
    const [users, setUsers] = useState([]);
  const navigate = useNavigate();
    const [data,setData]=useState({
       userId:"",
      title:"",
      body:"",
    })
    useEffect(() => {
        jsAxios
          .get("/Users")
          .then((res) => {
            setUsers(res.data);
          })
          .catch((err) => {
            console.log(err);
          });
      }, []);
    useEffect(()=>{

        if(id){

        jsAxios.get(`/posts/${id}`).then(res=>{
           setData({
            userId: res.data.userId,
             title: res.data.title,
             body: res.data.body,
           });
        })
      }
    },[])



    const handleAddPost=(e)=>{
      e.preventDefault();
      if(!id){
        jsAxios.post(`/posts`,data).then(res=>{
          console.log(res)
        })

      }else{
        //دیتا در اینجا همون چیزیست که در استیت ها قرار دارد
        jsAxios.put(`/posts/${id}`,data).then(res=>{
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
            <select className=" form-control m-2 w-100" value={data.userId} onChange={(e)=>setData({...data,userId:e.target.value})}>
              <option value="">Select user</option>
              {
                users.map(u=>(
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
                value={data.title}
                onChange={(e)=>setData({...data,title:e.target.value})}
                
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
                value={data.body}
                onChange={(e)=>setData({...data,body:e.target.value})}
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
