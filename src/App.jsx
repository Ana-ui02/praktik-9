import React, { useState } from "react";
import { MyContext } from "./context/MyContext";
import ChildA from "./components/ChildA";

function App() {
  const [user, setUser] = useState("Hello, World!");

  return (
    <MyContext.Provider value={{ user, setUser }}>
      <ChildA />
    </MyContext.Provider>
  )
}

export default App;
