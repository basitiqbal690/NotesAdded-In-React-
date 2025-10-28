import axios from "axios";
import React, { useEffect, useState } from "react";

const UseEffect = () => {
  const [data, setData] = useState([]);
  const [count, setCount] = useState(0);

  // let fetchData = async () => {
  //   let res = await fetch("https://jsonplaceholder.typicode.com/users");
  //   let resdata = await res.json();
  //   setData(resdata);
  //   console.log(resdata);
  // };

  useEffect(() => {
    console.log("use Effect is running");
  }, []);
  let handleClick = () => {
    setCount(count + 1);
    // console.log(count);
  };

  let fetchData = async () => {
    let res = await axios.get("https://jsonplaceholder.typicode.com/users");
    // let resdata = await res.json();
    setData(res.data);
    console.log(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-center text-3xl mt-3 font-bold">Use Effect Hook</h1>
      {data.map((elem) => (
        <div key={elem.id}>
          <span className="ml-10 ">
            <strong>UserName : </strong>
            {elem.username}
          </span>
          <span className="ml-30 ">
            <strong>WebSite : </strong>
            {elem.website}
          </span>
        </div>
      ))}

      <button
        className="bg-blue-500 p-2 rounded-2xl ml-10 text-white hover:scale-102 cursor-pointer"
        onClick={handleClick}
      >
        Increment
      </button>

      <h1 className="ml-10 text-2xl font-bold ">Count : {count}</h1>
    </div>
  );
};

export default UseEffect;
