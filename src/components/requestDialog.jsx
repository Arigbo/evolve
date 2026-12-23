"use client";
import { useState } from "react";
import { contactEmail } from "@/lib/site";
import Dialog from "./dialog";

const copy = {
  contact: {
    title: "Contact us",
    intro: "Tell us what you'd like to learn and we'll help you find the right course.",
    label: "Message",
    subject: () => "Question about Evolve",
  },
  enrol: {
    title: "Apply for a course",
    intro: "Apply as a student, or as a mentee if you'd like more personal guidance.",
    label: "Anything we should know? (optional)",
    subject: (f) => `Course application: ${f.course}`,
  },
  mentor: {
    title: "Become a mentor",
    intro: "Describe your experience and attach your resume to the email before you send it.",
    label: "Your experience",
    subject: (f) => `Mentor application: ${f.course}`,
  },
};

function RequestForm({ type, course, courses }) {
  const { intro, label, subject } = copy[type];
  const [sent, setSent] = useState(null);
  const [copied, setCopied] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const body = [
      `Name: ${f.name}`,
      `Email: ${f.email}`,
      f.course && `Course: ${f.course}`,
      f.role && `Applying as: ${f.role}`,
      f.message && `\n${f.message}`,
    ]
      .filter(Boolean)
      .join("\n");
    setSent(body);
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject(f)
    )}&body=${encodeURIComponent(body)}`;
  };

  // The form stays mounted while hidden, so "Edit" brings the answers back.
  return (
    <>
      {sent && (
        <div className="sent" role="status">
          <p>
            <strong>One more step: press send in your email app.</strong> We&apos;ve
            written the message for you, addressed to {contactEmail}.
          </p>
          <p>Nothing opened? Copy the message and email it to us instead.</p>
          <pre tabIndex={0}>{sent}</pre>
          <div className="actions">
            <button
              type="button"
              className="btn"
              onClick={() =>
                navigator.clipboard
                  ?.writeText(sent)
                  .then(() => setCopied(true), () => {})
              }
            >
              {copied ? "Copied" : "Copy message"}
            </button>
            <button
              type="button"
              className="btn quiet"
              onClick={() => {
                setSent(null);
                setCopied(false);
              }}
            >
              Edit
            </button>
          </div>
        </div>
      )}
      <form onSubmit={submit} hidden={!!sent}>
        <p>{intro}</p>
        <label>
          Full name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required />
        </label>
        {type !== "contact" && (
          <label>
            Course
            <select name="course" defaultValue={course} required>
              <option value="" disabled>
                Choose a course
              </option>
              {courses.map((title) => (
                <option key={title}>{title}</option>
              ))}
            </select>
          </label>
        )}
        {type === "enrol" && (
          <fieldset>
            <legend>I&apos;m applying as a</legend>
            <label>
              <input type="radio" name="role" value="Student" defaultChecked />
              Student
            </label>
            <label>
              <input type="radio" name="role" value="Mentee" />
              Mentee
            </label>
          </fieldset>
        )}
        <label>
          {label}
          <textarea name="message" rows={4} required={type !== "enrol"} />
        </label>
        <button className="btn">Continue in email</button>
      </form>
    </>
  );
}

export default function RequestDialog({ request, courses, onClose }) {
  return (
    <Dialog
      open={!!request}
      onClose={onClose}
      title={request ? copy[request.type].title : ""}
    >
      {request && <RequestForm {...request} courses={courses} />}
    </Dialog>
  );
}
