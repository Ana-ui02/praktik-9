import { MyContext } from "../context/MyContext";

function ChildB() {
    return (
        <MyContext.Consumer>
            {({ user, setUser }) => (
                <div>
                    <hr />
                    <h1>Component Child B</h1>
                    <div>
                    <p>{user}</p>
                    <button onClick={() => setUser("Hello, Context!")}>Change User</button>
                    </div>
                </div>
            )}
        </MyContext.Consumer>
    )
}
export default ChildB;