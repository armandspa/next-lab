// pages/contact.tsx
import { useState } from "react";
import type { SubmitEvent } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted");

    // console.log("Submitting form data:", { name, email, message });
  }

  return (
    <main
      style={{ maxWidth: 480, margin: "40px auto", fontFamily: "sans-serif" }}
    >
      <h1>Hubungi Kami</h1>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <label>
          Nama
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ display: "block", width: "100%", padding: 8 }}
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ display: "block", width: "100%", padding: 8 }}
          />
        </label>

        <label>
          Pesan
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            style={{ display: "block", width: "100%", padding: 8 }}
          />
        </label>

        <button type="submit" style={{ cursor: "pointer", padding: 8, backgroundColor: "#0070f3", color: "#fff", border: "none", borderRadius: 4 }}>
          kirim
        </button>

      </form>
    </main>
  );
}
