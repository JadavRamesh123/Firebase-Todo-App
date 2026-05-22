// Registration.jsx

import { useForm } from "react-hook-form";
import axios from "axios";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

import "./Register.css";

function Register() {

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



  // ================= REGISTER FUNCTION =================
  const onSubmit = async (data) => {

    // CLEAR OLD ERROR
    setBackendError("");

    try {

      const response = await axios.post(
        "http://localhost:3002/auth/register",
        data
      );

      console.log(response.data);

      reset();

      navigate("/login");

    } catch (error) {

      console.log(error);

      setBackendError(
        error.response?.data?.message ||
        "Register Failed"
      );

    }

  };



  return (

    <div className="register-page">

      <div className="register-container">

        <h1 className="register-title">
          Register
        </h1>

        <p className="register-subtitle">
          Create your account to continue
        </p>



        <form onSubmit={handleSubmit(onSubmit)}>

          {/* NAME */}
          <div className="input-group">

            <input
              type="text"
              placeholder="Enter name"
              {...register("name", {
                required:
                  "Name is required",
              })}
            />

            {errors.name && (

              <p className="error">
                {errors.name.message}
              </p>

            )}

          </div>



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

            {errors.email && (

              <p className="error">
                {errors.email.message}
              </p>

            )}

            {/* EMAIL ALREADY EXISTS */}
            {backendError ===
              "User already exists" && (

              <p className="error">
                {backendError}
              </p>

            )}

          </div>



          {/* PASSWORD */}
          <div className="input-group">

            <input
              type="password"
              placeholder="Enter password"
              {...register("password", {
                required:
                  "Password is required",

                minLength: {
                  value: 6,
                  message:
                    "Minimum 6 characters required",
                },
              })}
            />

            {errors.password && (

              <p className="error">
                {errors.password.message}
              </p>

            )}

          </div>



          <button
            type="submit"
            className="register-btn"
          >
            Register
          </button>

        </form>



        <p className="login-text">

          Already have account?

          <Link to="/login">
            {" "}Login
          </Link>

        </p>

      </div>

    </div>

  );
}

export default Register;