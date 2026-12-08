function Login() {
  return (
    <div className="login-container">
      <h1>Welcome Back!</h1>
      <p>Login to your CareerBridge account</p>

      <form>
        <input
          type="email"
          placeholder="Enter your email"
        />

        <input
          type="password"
          placeholder="Enter your password"
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;