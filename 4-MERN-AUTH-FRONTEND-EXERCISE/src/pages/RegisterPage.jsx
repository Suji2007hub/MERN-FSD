import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { authApi, getBackendMessage } from "../api/authApi";
import { validateRegister } from "../utils/validators";

const initialValues = { name: "", email: "", password: "", age: "" };

export default function RegisterPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  function update(event) {
    setValues((old) => ({ ...old, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setMessage("");
    const validationErrors = validateRegister(values);
    setErrors(validationErrors);
    if (validationErrors.length) return;

    setBusy(true);
    try {
      await authApi.register({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        age: Number(values.age)
      });
      navigate("/login", {
        replace: true,
        state: { successMessage: "Registration successful. Please log in." }
      });
    } catch (error) {
      setMessage(getBackendMessage(error));
      const backendErrors = error.response?.data?.errors;
      if (Array.isArray(backendErrors)) {
        setErrors(backendErrors.map((item) => typeof item === "string" ? item : item.message || JSON.stringify(item)));
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel">
      <h1>Register</h1>
      <form onSubmit={submit}>
        <label>Name<input name="name" value={values.name} onChange={update} /></label>
        <label>Email<input name="email" type="email" value={values.email} onChange={update} /></label>
        <label>Password<input name="password" type="password" value={values.password} onChange={update} /></label>
        <label>Age<input name="age" type="number" value={values.age} onChange={update} /></label>
        {errors.length > 0 && <ul className="errors">{errors.map((item, i) => <li key={i}>{item}</li>)}</ul>}
        {message && <p className="error-message">{message}</p>}
        <button disabled={busy}>{busy ? "Please wait..." : "Register"}</button>
      </form>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </section>
  );
}