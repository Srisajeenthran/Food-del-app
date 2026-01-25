import React, { useContext, useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'
import axios from "axios"

const LoginPopup = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext)

  const [currState, setcurrState] = useState("Login")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setData((data) => ({ ...data, [name]: value }))
    setError("") // Clear error when user types
  }

  const onLogin = async (event) => {
    event.preventDefault()
    setError("")
    setLoading(true)

    // ✅ make sure base url doesn't end with "/"
    const baseUrl = (url || "").replace(/\/$/, "")

    let newUrl = baseUrl
    if (currState === "Login") {
      newUrl += "/api/user/login"
    } else {
      newUrl += "/api/user/register"
    }

    // ✅ DEBUG LOGS
    console.log("Base url from context:", baseUrl)
    console.log("Request url:", newUrl)

    try {
      const response = await axios.post(newUrl, data)

      if (response.data.success) {
        setToken(response.data.token)
        localStorage.setItem("token", response.data.token)
        setShowLogin(false)
        setData({ name: "", email: "", password: "" })
      } else {
        setError(response.data.message || "Something went wrong. Please try again.")
      }
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className='login-popup'
      onClick={(e) => e.target.className === 'login-popup' && setShowLogin(false)}
    >
      <form
        onSubmit={onLogin}
        className="login-popup-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            onClick={() => {
              setShowLogin(false)
              setError("")
              setData({ name: "", email: "", password: "" })
            }}
            src={assets.cross_icon}
            alt="Close"
          />
        </div>

        {error && <div className="login-popup-error">{error}</div>}

        <div className="login-popup-inputs">
          {currState === "Login" ? null : (
            <input
              name='name'
              onChange={onChangeHandler}
              value={data.name}
              type="text"
              placeholder='Your name'
              required
              disabled={loading}
            />
          )}

          <input
            name='email'
            onChange={onChangeHandler}
            value={data.email}
            type="email"
            placeholder='Your email'
            required
            disabled={loading}
          />

          <input
            name='password'
            onChange={onChangeHandler}
            value={data.password}
            type="password"
            placeholder='Password'
            required
            disabled={loading}
            minLength={6}
          />
        </div>

        <button type='submit' disabled={loading}>
          {loading ? (
            <>
              <span className="login-popup-loading"></span> Processing...
            </>
          ) : (
            currState === "Sign Up" ? "Create account" : "Login"
          )}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required disabled={loading} />
          <p>By continuing, I agree to the terms of use & Privacy policy</p>
        </div>

        {currState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => { setcurrState("Sign Up"); setError("") }}>
              Click here
            </span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => { setcurrState("Login"); setError("") }}>
              Login here
            </span>
          </p>
        )}
      </form>
    </div>
  )
}

export default LoginPopup
