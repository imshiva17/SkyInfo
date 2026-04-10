import { useState } from "react";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import User from "./pages/User";

export default function App() {
  const [user, setUser] = useState(null);

  if (!user) return <Login setUser={setUser} />;

  if (user.role === "admin") return <Admin />;

  return <User />;
}