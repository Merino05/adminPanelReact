import React from "react";
import Parent from "../toDO/Parent";
import useTitle from "../Hooks/useTitle";

const News = () => {
  useTitle("News");

  return (
    <div className="">
      <h4 className="">
        News
      </h4>
      <Parent/>
      {/* search */}
      {/* table */}
    </div>
  );
};
export default News;
