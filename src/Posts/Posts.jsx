import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getPostsService } from "../servises/postsServises";
import Swal from "sweetalert2";
import axios from "axios";
import useTitle from "../Hooks/useTitle";

const Posts = () => {
  useTitle("Posts");
  const [posts, setPosts] = useState([]);
  const [mainPosts, setMainPosts] = useState([]);
  const navigate = useNavigate();
  const [uId, setUId] = useState("");
  const getPosts = async () => {
    const res = await getPostsService();
    setPosts(res.data);
    setMainPosts(res.data);
  };
  useEffect(() => {
    getPosts();
  }, []);
  ///sreachbox
  const handleSearch = () => {
    if (uId && parseInt(uId) > 0) {
      const searchUserId = parseInt(uId);
      setPosts(mainPosts.filter((p) => p.userId === searchUserId));
      // خطای قبلی اینجا بود. نیازی به .target.value نیست، uId خودش مقدار است:
      //  console.log("Searching for User ID:", uId)
    } else setPosts(mainPosts);
  };
  useEffect(() => {
    handleSearch();
  }, [uId]);

  const handleDelete = (postId) => {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success mx-1",
        cancelButton: "btn btn-danger mx-1",
      },
      buttonsStyling: false,
    });
    swalWithBootstrapButtons
      .fire({
        title: `Are you sure to delete ${postId}?`,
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
            url: `https://jsonplaceholder.typicode.com/posts/${postId}`,
            method: "DELETE",
          }).then((res) => {
            if (res.status === 200) {
              //چون از سرور ما به طور واقعی پاک نمیشه و با رفرش صفحه موارد پاک شده بر میگرده یک فیلتر میزنیم:
              const newUsers = posts.filter((u) => u.id !== postId);
              setPosts(newUsers);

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
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          swalWithBootstrapButtons.Fire({
            title: "Cancelled",
            text: "Your imaginary user is safe :)",
            icon: "error",
          });
        }
      });
  };

  return (
    <div className="">
      {/* table */}
      <div className="container">
        <h2>Table</h2>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus
          ration
        </p>
        <div className="  d-flex flex-row justify-content-between align-items-center">
          <Link to="/posts/add">
            <button
              type="button"
              className="btn btn-success text-white fs-3  py-0"
            >
              +
            </button>
          </Link>
          {/* search */}
          <div>
            <div className="col-sm-10">
              <input
                type="number"
                className="form-control m-2"
                placeholder="search..."
                onChange={(e) => setUId(e.target.value)}
                value={uId}
              />
            </div>
          </div>
        </div>
        {posts.length ? (
          <table className="table ">
            <thead>
              <tr>
                <th>#</th>
                <th>User</th>
                <th>Title</th>
                <th>Body</th>
                <th>Edit</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setUId(u.userId);
                    }}
                  >
                    {u.userId}
                  </td>
                  <td className=" w-25">{u.title}</td>
                  <td className=" w-50">{u.body}</td>
                  <td>
                    <i
                      className="fa-solid fa-trash p-2"
                      onClick={() => handleDelete(u.id)}
                    ></i>
                    <i
                      className="fa-solid fa-pen-to-square p-2 "
                      onClick={() => {
                        return navigate(
                          `/posts/Add/${u.id}`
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
export default Posts;
