"use client";

import { useState } from "react";

export default function LikeButton({productId}:{productId:string}){

    const [liked,setLike] = useState(true);
    return (<div >

        <button onClick={()=>setLike(!liked)}  style={{
        padding: "8px 12px",
        background: liked ? "crimson" : "#ddd",
        color: liked ? "white" : "black",
        borderRadius: "6px",
      }}>{liked ? "Liked ❤️" : "Like ❤️"}</button>

    </div>)
}