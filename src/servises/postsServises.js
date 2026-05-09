import React from "react";
import { jsAxios } from "../JpAxios";

export const getPostsService=()=>{
    return jsAxios.get('/Posts');
}