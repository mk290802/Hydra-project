import { useState, useRef } from "react";

async function authenticate({ identifier, password }) {
  throw new Error("authenticate not implemented yet");
}

export default function LoginPage({ onLoginSuccess }) {
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [errors, setErrors] = useState({});
  const identifierRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};
    const id = form.identifier.trim();
    const isEmail = /\S+@\S+\.\S+/.test(id);
    const isMobile = /^\+?[0-9\s-]{7,15}$/.test(id);

    if (!id) next.identifier = "Enter your email address or mobile number.";
    else if (!isEmail && !isMobile)
      next.identifier = "Enter a valid email address or mobile number.";

    if (!form.password) next.password = "Enter your password.";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    try {
      const user = await authenticate(form);
      onLoginSuccess?.(user);
    } catch {
      setStatus("failed");
    }
  };

  const handleTryAgain = () => {
    setForm({ identifier: "", password: "" });
    setErrors({});
    setStatus("idle");
    setTimeout(() => identifierRef.current?.focus(), 0);
  };

 return ( 
    <main> 
        <h1>Sign In</h1>

        {staus === "failed" ? ( 
            <section role="alert">
                <p>The login details are incorrect.</p>
                <button type="button" onClick={handleTryAgain}>
                    Try Again 
                </button>
            </section>
        ) : ( 
            <form onSubmit={handleSubmit} noValidate>
                <div> 
                    <label htmlFor="identifier">
                        Email address or mobile number
                    </label>

                    <input
                    id="identifier"
                    name="identifier"
                    type="text"
                    autoComplete="username"
                    ref={identifierRef}
                    value={form.identifier}
                    onChange={handleChange}
                    />

                    {errors.identifier && <span>{errors.identifier}</span>}
                </div>

                <button type="submit" disabled={status === "submittng"}>
                    {status === "submitting" ? "Logging in..." : "Log In"}
                    </button>
                    </form>
        )}
        </main>
 ); 
}

  