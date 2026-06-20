import React, { useEffect, useState } from "react";
import mockdata from "./mokdata.json";

function Details() {
  const [data, setData] = useState([]);
  // useEffect(() => {
  //   fetch("https://jsonplaceholder.typicode.com/users")
  //     .then((res) => res.json())
  //     .then((data) => setData(data));
  // }, []);

  useEffect(() => {
    setData(mockdata.users);
  }, []);

  return (
    <div className="mt-20 px-10">

      <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text mb-5">
        Details Page
      </h1>

      <div className="flex overflow-x-auto gap-6 pb-4 ">

        {data.map((user) => (
          <div
            key={user.id}
            className="min-w-[350px] min-h-[300px]  bg-white rounded-xl shadow-md p-5 border border-gray-200 hover:shadow-xl transition duration-300 flex-shrink-0"
          >
            <h3 className="text-lg font-semibold text-gray-800">
              ID: <span className="text-blue-500">{user.id}</span>
            </h3>

            <h3 className="text-lg font-semibold text-gray-800">
              Name: <span className="text-purple-500">{user.name}</span>
            </h3>

            <h3 className="text-sm text-gray-600 break-all">
              Email: <sapn className="text-red-500">{user.email}</sapn>
            </h3>

            <h3 className="text-md font-bold text-balck-500 mt-2">
              Salary:<span className="text-green-500">{user.Salary}</span>
            </h3>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Details;