import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    console.log("Signup");
    try {
      const userData = {
        username,
        email,
        password,
      };

      const res = await axios.post(
        "http://localhost:3000/auth/sign-up",
        JSON.stringify(userData),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res.status === 201) {
        console.log("user registered successfully!");
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="login-main h-screen w-screen flex flex-col justify-center items-center bg-no-repeat font-poppins bg-linear-to-r from-slate-50 to-violet-100">
        <p className="text-raspberry-rose font-semi-bold font-poppins text-5xl p-4 m-6">
          Sign up
        </p>
        <div className="border-1-violet-300 rounded-md w-[50vw] h-[60vh] flex shadow-md shadow-violet-300">
          {/* div 2 */}

          <div className="bg-white w-full text-olivewood flex flex-col justify-center items-center gap-8 border border-raspberry-rose  rounded-md font-poppins">
            <form method="post" className="flex flex-col gap-6">
              <div className="flex items-center gap-2 border-b-2 border-slate-600 pb-1 w-90 pl-1">
                {/* <CiUser className="size-6" /> */}
                <input
                  type="text"
                  placeholder="username"
                  name="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="text-olivewood text-[19px] outline-0"
                />
              </div>
              <div className="flex items-center gap-2 border-b-2 border-slate-600 pb-1 w-90 pl-1">
                {/* <CiUser className="size-6" /> */}
                <input
                  type="text"
                  placeholder="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="text-olivewood text-[19px] outline-0"
                />
              </div>

              <div className="flex items-center gap-2 border-b-1 border-raspberry-rose pb-2 pl-1 w-90">
                {/* <CiLock className="size-6" /> */}
                <input
                  type="password"
                  placeholder="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="text-olivewood text-[19px] outline-0"
                />
              </div>
              <div>
                <button
                  className="w-30 h-10 mb-2  bg-slate-800 border-transparent rounded-sm text-violet-50 flex items-center justify-center cursor-pointer"
                  type="submit"
                  value="submit"
                  onClick={handleSignUp}
                >
                  Sign Up
                </button>
                <p
                  className="text-[15px] text-slate-900 cursor-pointer hover:text-custom-pink"
                  onClick={() => navigate("/login")}
                >
                  Already have an account? Login
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignUp;
