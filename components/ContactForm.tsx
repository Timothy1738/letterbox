"use client";
// ^ This line makes it a Client Component: it runs in the visitor's browser,
// so it can react to clicks and typing. Without it, the code only runs on the server.

import { useState } from "react";
import Icon from "./Icon";
import { SITE } from "@/lib/data";

export default function ContactForm() {
  // useState keeps a value that, when changed, redraws the component.
  // sentTo starts as null. After submitting it holds the sender's first name.
  const [sentTo, setSentTo] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    // Stage 5 sends this to the server and emails it. For now we only say thank you.
    setSentTo(name.split(" ")[0] || "friend");
  }

  if (sentTo) {
    return (
      <div className="card" style={{ padding: 28 }}>
        <Icon name="check" size={28} />
        <h3 style={{ margin: "10px 0 6px" }}>Thank you, {sentTo}</h3>
        <p className="mut" style={{ margin: 0 }}>
          Your message is ready. Nothing is sent yet in Stage 1; later it will be delivered to {SITE.email}.
        </p>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={handleSubmit} style={{ padding: 24 }}>
      <div className="two-fields">
        <div className="field">
          <label htmlFor="cn">Name</label>
          <input id="cn" name="name" required />
        </div>
        <div className="field">
          <label htmlFor="ce">Email</label>
          <input id="ce" name="email" type="email" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor="cs">Subject</label>
        <select id="cs" name="subject">
          <option>General question</option>
          <option>Subscription or payment</option>
          <option>A story that helped me</option>
          <option>Invite the author to speak</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="cm">Message</label>
        <textarea id="cm" name="message" required />
      </div>
      <button className="btn gold">Send message</button>
    </form>
  );
}
