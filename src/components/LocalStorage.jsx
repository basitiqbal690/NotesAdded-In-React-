import React from "react";

const LocalStorage = () => {
  // localStorage.clear();

  const userData1 = [
    {
      userName: "Basit iqbal",
      userAge: 24,
      userUni: "UCP",
    },
    {
      userName: "Adeel Khan",
      userAge: 14,
      userUni: "school",
    },
  ];
  localStorage.setItem("UserData1", JSON.stringify(userData1));

  let data = JSON.parse(localStorage.getItem("UserData1"));
  // console.log(data);

  return (
    <div>
      <h1 className="text-center text-3xl mt-3 font-bold">
        Local Storage topic
      </h1>

      {data.map((elem, idx) => (
        <div key={idx}>
          <span className="ml-10 mt-2 font-bold">{idx}</span>
          <span className="ml-10 mt-2 font-bold">{elem.userName}</span>
          <span className="ml-10 mt-2 font-bold">{elem.userAge}</span>
          <span className="ml-10 mt-2 font-bold">{elem.userUni}</span>
        </div>
      ))}
    </div>
  );
};

export default LocalStorage;
