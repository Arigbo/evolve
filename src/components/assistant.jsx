"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, SendHorizontal, X } from "lucide-react";
import { useUI } from "./providers";

const problems = {
  not_configured: "The course assistant isn't available yet. You can send your question to our team instead.",
  rate_limited: "That's a lot of questions at once. Wait a minute, then try again.",
};
const fallback = "I couldn't get an answer. Check your connection and try again.";

export default function Assistant({ lesson }) {
  const { openRequest } = useUI();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [problem, setProblem] = useState(null);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const log = useRef(null);
  const field = useRef(null);
  const launcher = useRef(null);

  useEffect(() => {
    if (open) field.current?.focus();
  }, [open]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, busy, problem]);

  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };

  const send = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next = [...messages, { sender: "user", text }];
    setMessages(next);
    setInput("");
    setProblem(null);
    setBusy(true);
    field.current?.focus(); // the send button is about to be disabled
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, lesson }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessages([...next, { sender: "ai", text: data.text }]);
    } catch (error) {
      // Give the question back so it can be sent again.
      setMessages(messages);
      setInput(text);
      setProblem(problems[error.message] ? error.message : "other");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="assistant">
      {open && (
        <section
          aria-label="Course assistant"
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          <header>
            <h2>Course assistant</h2>
            <button type="button" className="icon-btn" aria-label="Close" onClick={close}>
              <X aria-hidden="true" />
            </button>
          </header>
          <div className="log" ref={log} role="log">
            {!messages.length && !problem && (
              <p className="hint">
                Ask about {lesson ? <>“{lesson}”</> : "this course"}. Answers are written
                by AI and can be wrong.
              </p>
            )}
            {messages.map((m, i) => (
              <p key={i} className={m.sender}>
                {m.text}
              </p>
            ))}
            {busy && <p className="hint">Writing an answer…</p>}
            {problem && (
              <div className="problem">
                <p>{problems[problem] || fallback}</p>
                {problem === "not_configured" && (
                  <button type="button" className="link" onClick={() => openRequest("contact")}>
                    Contact us
                  </button>
                )}
              </div>
            )}
          </div>
          <form onSubmit={send}>
            <input
              ref={field}
              aria-label="Your question"
              placeholder="Type a question"
              value={input}
              maxLength={2000}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="icon-btn" aria-label="Send" disabled={busy || !input.trim()}>
              <SendHorizontal aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
      <button
        ref={launcher}
        type="button"
        className="btn launcher"
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <MessageCircle aria-hidden="true" /> <span>Ask a question</span>
      </button>
    </div>
  );
}
