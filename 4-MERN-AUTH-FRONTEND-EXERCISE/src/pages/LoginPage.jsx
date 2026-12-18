import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { authApi, getBackendMessage, getUserFromResponse } from "../api/authApi";
import { useAuth } from "../context/AuthContext";
import { validateLogin } from "../utils/validators";

export default function LoginPage() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { login, sessionMessage, clearSessionMessage } = useAuth();
  const successMessage = location.state?.successMessage;

  function update(event) {
    setValues((old) => ({ ...old, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    clearSessionMessage();
    const validationErrors = validateLogin(values);
    setErrors(validationErrors);
    if (validationErrors.length) return;

    setBusy(true);
    try {
      const response = await authApi.login({
        email: values.email.trim(),
        password: values.password
      });
      login(getUserFromResponse(response));
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setMessage(getBackendMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel">
      <h1>Login</h1>
      {successMessage && <p className="success-message">{successMessage}</p>}
      {sessionMessage && <p className="error-message">{sessionMessage}</p>}
      <form onSubmit={submit}>
        <label>Email<input name="email" type="email" value={values.email} onChange={update} /></label>
        <label>Password<input name="password" type="password" value={values.password} onChange={update} /></label>
        {errors.length > 0 && <ul className="errors">{errors.map((item, i) => <li key={i}>{item}</li>)}</ul>}
        {message && <p className="error-message">{message}</p>}
        <button disabled={busy}>{busy ? "Please wait..." : "Login"}</button>
      </form>
      <p>New user? <Link to="/register">Register</Link></p>
    </section>
  );
}