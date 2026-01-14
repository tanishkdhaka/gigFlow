
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Register() {
    const navigate = useNavigate();
 
    const[name,setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
  
    async function handleLogin(e: React.FormEvent) {
      e.preventDefault();
      setLoading(true);
      setError(null);
  
      try {
        const res = await fetch("http://localhost:4000/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", // 🔴 REQUIRED
          body: JSON.stringify({ name,email, password }),
        });
  
        if (!res.ok) {
          throw new Error("Invalid email or password");
        }
  

 
        navigate("/Login");          // ✅ redirect
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="w-96 p-6 border rounded flex flex-col gap-4"
      >
        <h1 className="text-2xl font-bold">Login</h1>

        {error && <p className="text-red-500">{error}</p>}

      
        <input
          type="text"
          placeholder="Name"
          className="border p-2 rounded"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="border p-2 rounded"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 rounded"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white p-2 rounded"
        >
          {loading ? "Logging in..." : "Register"}
        </button>
      </form>
    </div>
  )
}

export default Register