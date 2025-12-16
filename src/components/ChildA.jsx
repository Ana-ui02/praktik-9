import React from "react";
import {useContext} from "react";
import { MyContext } from "../context/MyContext";
import ChildB from "./ChildB";

function ChildA() {
    const { user, setUser } = useContext(MyContext);
    return (
        <>
            <h1>Component Child A</h1>
            <div>
                <p>{user}</p>
                <button onClick={() => setUser ("Hello, React!")}>Change User</button>
            </div>
            <ChildB />
        </>
    )
}
export default ChildA;