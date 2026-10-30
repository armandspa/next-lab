// pages/test-input.tsx
import { useState } from "react";

export default function TestInputPage() {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(">>> HANDLER MASUK <<<", name);
    alert("Handler masuk! Nama: " + name);
  }

  return (
    <main style={{ padding: 40 }}>
      <h1>Test Input</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nama"
        />
        <button type="submit">Kirim</button>
      </form>
    </main>
  );
}