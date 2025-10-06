import React from "react";

const fetchData = async () => {
  const api = await fetch("https://jsonplaceholder.typicode.com/todos");
  const result = await api.json();
 
     return result;
 // ✅ return the data
};

// Since we're using async, this must be a Server Component (not "use client")
const Page = async () => {
  const data = await fetchData(); // ✅ get returned data

  return (
    <div>
      {data.slice(0, 10).map((todo) => ( // show only 10 for clarity
        <div key={todo.id}>{todo.title}</div>
      ))}
    </div>
  );
};

export default Page;
