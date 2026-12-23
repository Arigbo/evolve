"use client";
import { useUI } from "./providers";

/** Button that opens a request dialog; usable from server components. */
export default function OpenButton({ type, course, className = "btn", children }) {
  const { openRequest } = useUI();
  return (
    <button
      type="button"
      className={className}
      onClick={() => openRequest(type, course)}
    >
      {children}
    </button>
  );
}
