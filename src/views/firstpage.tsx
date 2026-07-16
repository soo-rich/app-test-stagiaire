'use client'

import instance_api from "@/services/api";



const FirstPage = ()=>{
  const checketObject = async () => {
    return instance_api.get("objects");
  };

  const data = checketObject();
    return <span>{JSON.stringify(data)}</span>
}


export default FirstPage