import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getBackendMessage } from "../api/authApi";

export default function DashboardPage() {
  const { user, logout, reloadProfile } = useAuth();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function reload() {
    setMessage("");
    setBusy(true);
    try {
      await reloadProfile();
      setMessage("Profile reloaded successfully.");
    } catch (error) {
      setMessage(getBackendMessage(error));
    } finally {
      setBusy(false);
    }
  }

  const role = String(user?.role || "").toUpperCase();

  return (
    <section className="panel">
      <h1>{role === "ADMIN" ? "Admin Dashboard" : "Customer Dashboard"}</h1>
      <h2>Profile</h2>
      <p><strong>Name:</strong> {user?.name ?? "—"}</p>
      <p><strong>Email:</strong> {user?.email ?? "—"}</p>
      <p><strong>Age:</strong> {user?.age ?? "—"}</p>
      <p><strong>Role:</strong> {user?.role ?? "—"}</p>
      {message && <p>{message}</p>}
      <div className="actions">
        <button onClick={reload} disabled={busy}>{busy ? "Please wait..." : "Reload profile"}</button>
        <button type="button" onClick={logout}>Logout</button>
      </div>
    </section>
  );
}