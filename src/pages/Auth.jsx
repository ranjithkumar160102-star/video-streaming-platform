import { useState } from "react"

export default function Auth() {

  const [isLogin, setIsLogin] =
    useState(true)

  const [username, setUsername] =
    useState("")

  const [email, setEmail] =
    useState("")

  const [password, setPassword] =
    useState("")

  const handleAuth = async () => {

    console.log("Button Clicked")

    // SIGNUP
    if (!isLogin) {

      const newUser = {
        id: Date.now(),
        username,
        email,
        password,
        channelId: Date.now().toString(),
      }

      try {

        await fetch(
          "https://api-mockforge.onrender.com/api/databases/6a11ee6ec1d29bb9e9f3e6d0/resources/user",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify(newUser),
          }
        )

        alert("Signup Successful")

        setIsLogin(true)

        setUsername("")
        setEmail("")
        setPassword("")

      } catch (error) {

        console.log(error)

        alert("Signup Failed")

      }

    }

   // LOGIN
else {

  try {

    const res = await fetch(
      "https://api-mockforge.onrender.com/api/databases/6a11ee6ec1d29bb9e9f3e6d0/resources/user"
    )

    const users = await res.json()

    console.log(users)

    const foundUser = users.find(
      (user) =>
        String(user.email).trim() ===
          String(email).trim() &&

        String(user.password).trim() ===
          String(password).trim()
    )

    console.log(foundUser)

    if (foundUser) {

      alert("Login Success")

      localStorage.setItem(
        "user",
        JSON.stringify(foundUser)
      )

      window.location.href = "/"

    } else {

      alert("Invalid Email or Password")

    }

  } catch (error) {

    console.log(error)

    alert("Login Failed")

  }

}

  }

  return (

    <div className="min-h-screen bg-[#020817] flex items-center justify-center px-5">

      <div className="w-full max-w-md bg-[#081121] border border-cyan-500/10 rounded-3xl p-8 shadow-2xl">

        <h1 className="text-4xl font-bold text-white text-center">

          {isLogin ? "Login" : "Signup"}

        </h1>

        <p className="text-gray-400 text-center mt-3">

          Welcome to Video Streaming Platform

        </p>

        <div className="mt-8 space-y-5">

          {!isLogin && (

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              className="w-full bg-[#020817] border border-cyan-500/20 text-white px-5 py-4 rounded-2xl outline-none"
            />

          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="w-full bg-[#020817] border border-cyan-500/20 text-white px-5 py-4 rounded-2xl outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full bg-[#020817] border border-cyan-500/20 text-white px-5 py-4 rounded-2xl outline-none"
          />

          <button
            type="button"
            onClick={handleAuth}
            className="w-full bg-gradient-to-r from-cyan-400 to-blue-600 text-white py-4 rounded-2xl font-bold cursor-pointer"
          >

            {isLogin
              ? "Login"
              : "Create Account"}

          </button>

        </div>

        <p className="text-gray-400 text-center mt-6">

          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            onClick={() =>
              setIsLogin(!isLogin)
            }
            className="text-cyan-400 ml-2 font-semibold"
          >

            {isLogin ? "Signup" : "Login"}

          </button>

        </p>

      </div>

    </div>

  )

}