// Login.jsx

import { useForm } from "react-hook-form";
import axios from "axios";

import {Link,useNavigate} from "react-router-dom";

import { useState } from "react";

import "./Login.css";

function Login() {

  const navigate = useNavigate();

  // BACKEND ERROR
  const [backendError, setBackendError] =
    useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();



  // LOGIN FUNCTION
  const onSubmit = async (data) => {

    // CLEAR OLD ERROR
    setBackendError("");

    try {

      const response = await axios.post(
        "http://localhost:3002/auth/login",
        data
      );

      // STORE TOKENS
      localStorage.setItem(
        "accessToken",
        response.data.accessToken
      );

      localStorage.setItem(
        "refreshToken",
        response.data.refreshToken
      );

      reset();

      navigate("/todo");

    } catch (error) {

      console.log(error);

      // SET ERROR MESSAGE
      setBackendError(
        error.response?.data?.message ||
        "Login Failed"
      );

    }

  };



  return (

    <div className="login-page">

      <div className="login-container">

        <h1 className="login-title">
          Login
        </h1>

        <p className="login-subtitle">
          Welcome back please login to your account
        </p>



        <form onSubmit={handleSubmit(onSubmit)}>

          {/* EMAIL */}
          <div className="input-group">

            <input
              type="email"
              placeholder="Enter email"
              {...register("email", {
                required:
                  "Email is required",
              })}
            />

            <p className="error" id="er">
              {errors.email?.message}
            </p>

          </div>



          {/* PASSWORD */}
          <div className="input-group">

            <input
              type="password"
              placeholder="Enter password"
              {...register("password", {
                required:
                  "Password is required",
              })}
            />

            <p className="error">
              {errors.password?.message}
            </p>

          </div>



          {/* BACKEND ERROR */}
          {backendError && (

            <p
              style={{
                color: "#ffb3b3",
                marginBottom: "15px",
                fontSize: "14px",
              }}
            >
              {backendError}
            </p>

          )}



          <button
            type="submit"
            className="login-btn"
          >
            Login
          </button>

        </form>

        <p className="register-text">

          Don't have an account?

          <Link to="/register">
            {" "}Signup
          </Link>

        </p>``

      </div>

    </div>

  );
}

export default Login;