import { useState, useMemo } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [loading, setLoading] = useState(false);

  const isValid = useMemo(
    () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
    [email]
  );

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", msg: "" });

    if (!isValid) {
      setStatus({ type: "error", msg: "Please enter a valid email." });
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.error || "Something went wrong");

      setStatus({ type: "ok", msg: "Thanks! A welcome email is on the way." });
      setEmail("");
    } catch (err) {
      setStatus({ type: "error", msg: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="newsletter">
      <form className="newsletter-bar" onSubmit={onSubmit} noValidate>
        <span className="label">SIGN UP FOR OUR DAILY INSIDER</span>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email"
          autoComplete="email"
          required
        />

        <button
          className="btn subscribe"
          type="submit"
          disabled={loading || !email.trim()}
          aria-busy={loading ? "true" : "false"}
        >
          {loading ? "Subscribing…" : "Subscribe"}
        </button>
      </form>

      {status.msg && (
        <p
          className="news-status"
          role="status"
          aria-live="polite"
          style={{ color: status.type === "error" ? "#b91c1c" : "#374151" }}
        >
          {status.msg}
        </p>
      )}
    </section>
  );
}
