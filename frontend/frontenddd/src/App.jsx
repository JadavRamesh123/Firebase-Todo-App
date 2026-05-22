
import {BrowserRouter,Routes,Route,Navigate} from "react-router-dom";
import Register from "./Registration";
import Login from "./Login";
import { Todo } from "./Todo";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* DEFAULT */}
        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* TODO */}
        <Route
          path="/todo"
          element={<Todo />}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;