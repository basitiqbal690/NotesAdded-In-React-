import React, { useState } from "react";

const ApiCalling = () => {
  const [data, setDta] = useState([]);

  let handleFetch = async () => {
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setDta(data);
      console.log(data.title);
      data.map((elem) => console.log(elem.id));
    } catch (error) {
      throw new Error("Catched error", error);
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
      {/* Title :{" "} */}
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

export default ApiCalling;
