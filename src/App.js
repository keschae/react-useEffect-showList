import React, { useState, useEffect } from "react";
import "./style.css";

export default function App() {

  let [list, setList] = useState(null);

  useEffect(() => {
    fetch("https://my-json-server.typicode.com/typicode/demo/posts")
      .then((response) => response.json())
      .then((data) => setList(data));
  }, []);

  console.log(list);

  return (
    <div>
      <p>{list[0]}.title</p>
      <h1>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
    </div>
  );
}

// https://my-json-server.typicode.com/typicode/demo/posts
