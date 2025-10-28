import React, { useState } from "react";
import axios from "axios";

const Axios = () => {
  const [data, setData] = useState([]);

  let handleFetch = async () => {
    try {
      await axios
        .get("https://fakestoreapi.com/products")
        .then((res) => setData(res.data));
    } catch (error) {
      throw new Error("Error catched", error);
    }
  };
  return (
    <div>
      <h1 className="text-center text-3xl mt-3 font-bold">Api Calling</h1>
      <button
        onClick={handleFetch}
        className=" border p-2 rounded cursor-pointer ml-10 mt-3 bg-blue-600 text-white"
      >
        Fetch data
      </button>
      <h1 className="ml-10 font-bold"></h1>
      {data.map((elem) => (
        <div className="ml-10 mt-7">
          <strong>id : </strong>
          {elem.id}
          <strong className="ml-10">Title : </strong>
          {elem.title}
        </div>
      ))}
    </div>
  );
};

export default Axios;
