// Todo.jsx

import { useEffect, useState } from "react";
import axios from "axios";
import { generateToken } from "./firebase";
import "./App.css";

import { useNavigate } from "react-router-dom";

export function Todo() {

  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);
  const [token, setToken] = useState("");

  const navigate = useNavigate();

  useEffect(() => {

    const getFCMToken = async () => {

      const currentToken = await generateToken();

      console.log("Generated Token:", currentToken);

      if (currentToken) {
        setToken(currentToken);
      }

    };

    getFCMToken();

    fetchTodos();

  }, []);

  const logout = () => {

    localStorage.removeItem(
      "accessToken"
    );

    localStorage.removeItem(
      "refreshToken"
    );

    // alert("Logout Successful");

    navigate("/login");

  };


  const getAccessToken = () => {
    return localStorage.getItem(
      "accessToken"
    );

  };

  const fetchTodos = async () => {

    try {

      const accessToken = getAccessToken();

      const res = await axios.get(
        "http://localhost:3002/api/todos",
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      setTodos(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const createTodo = async () => {

    if (!title) {

      alert("Please enter todo");

      return;

    }

    try {

      const accessToken = getAccessToken();

      await axios.post(
        "http://localhost:3002/api/todos/create",
        {
          title,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      setTitle("");

      fetchTodos();

    } catch (error) {

      console.log(error);

    }

  };

  const completeTodo = async (id) => {

    try {

      const accessToken = getAccessToken();

      if (!token) {

        alert("FCM Token not generated");

        return;

      }

      await axios.put(
        `http://localhost:3002/api/todos/complete/${id}`,
        {
          token,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      fetchTodos();

    } catch (error) {

      console.log(error);

    }

  };

  const deleteTodo = async (id) => {

    try {

      const accessToken = getAccessToken();

      await axios.delete(
        `http://localhost:3002/api/todos/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      fetchTodos();

    } catch (error) {

      console.log(error);

    }

  };



  return (

    <div className="container">

      {/* HEADER */}
      <div className="header">

        <h1 className="heading">
          Todo App 🔥
        </h1>

        <button
          onClick={logout}
          className="logout-btn"
        >
          Logout
        </button>

      </div>



      {/* INPUT */}
      <div className="input-box">

        <input
          type="text"
          placeholder="Enter Todo"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <button
          className="add-btn"
          onClick={createTodo}
        >
          Add
        </button>

      </div>



      {/* TODOS */}
      <ul className="todo-list">

        {todos.map((todo) => (

          <li
            className="todo-item"
            key={todo.id}
          >

            <span
              className={`todo-text ${
                todo.completed
                  ? "completed"
                  : ""
              }`}
            >
              {todo.title}
            </span>



            <div className="btn-group">

              {!todo.completed && (

                <button
                  className="complete-btn"
                  onClick={() =>
                    completeTodo(todo.id)
                  }
                >
                  Complete
                </button>

              )}



              <button
                className="delete-btn"
                onClick={() =>
                  deleteTodo(todo.id)
                }
              >
                Delete
              </button>

            </div>

          </li>

        ))}

      </ul>

    </div>

  );
}