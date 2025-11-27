import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState(null); // "loading" | "success" | "error"
  const [debug, setDebug] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setDebug("");

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));
      setDebug(`Status: ${res.status}, Response: ${JSON.stringify(data)}`);

      if (!res.ok || !data.success) {
        setStatus("error");
        return;
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      console.error("Fetch error:", err);
      setDebug(`Fetch error: ${err.message}`);
      setStatus("error");
    }
  };

  return (
    <section className="section">
      <h2>Contact</h2>
      <p>Got a project? Let’s talk.</p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          className="btn-primary"
          disabled={status === "loading"}
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>

        {status === "success" && <p>✅ Message saved successfully!</p>}
        {status === "error" && <p>❌ Something went wrong. Try again.</p>}

        {debug && (
          <pre
            style={{
              marginTop: "1rem",
              fontSize: "0.75rem",
              background: "#020617",
              padding: "0.75rem",
              borderRadius: "0.5rem",
              overflowX: "auto",
            }}
          >
            {debug}
          </pre>
        )}
      </form>
    </section>
  );
};

export default Contact;
