
import Signup from "./components/signup/signup";
import Login from "./components/Login/Login";

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

  if (currentPath === "/signup") {
    return <Signup />;
  }

  if (currentPath === "/login" || currentPath === "/") {
    return <Login />;
  }

  return <Login />;
}

export default App;
