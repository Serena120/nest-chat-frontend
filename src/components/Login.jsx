import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("jwtoken");
    if (loggedIn) {
      navigate("/");
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userData = {
        username,
        password,
      };

      const res = await axios.post(
        "http://localhost:3000/auth/login",
        JSON.stringify(userData),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (res.status === 200) {
        console.log("user logged in successfully!", {
          accessToken: res.data.accessToken,
          // refreshToken: res.data.refreshToken,
        });

        const token = res.data.accessToken;

        localStorage.setItem("jwtoken", "Bearer " + token);

        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="login-main h-screen w-screen flex flex-col justify-center items-center bg-no-repeat font-poppins bg-linear-to-r from-slate-50 to-violet-100">
        <p className="text-raspberry-rose font-semi-bold font-poppins text-5xl p-4 m-6">
          Login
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
                  onClick={handleLogin}
                >
                  Login
                </button>
                <p
                  className="text-[15px] text-slate-900 cursor-pointer hover:text-custom-pink"
                  onClick={() => navigate("/sign-up")}
                >
                  Need an account? sign up
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
