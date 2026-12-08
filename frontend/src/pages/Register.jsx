function Register() {
  return (
    <div className="login-container">
      <h1>Create Account</h1>
      <p>Join CareerBridge today!</p>

      <form>
        <input
          type="text"
          placeholder="Enter your full name"
        />

        <input
          type="email"
          placeholder="Enter your email"
        />

        <input
          type="password"
          placeholder="Create password"
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;