import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText("");
  };

  return (
    <form
      onSubmit={submit}
      className="mx-auto flex w-full max-w-3xl items-center gap-3 rounded-full border border-emerald-100/35 bg-white/10 p-2 pl-4 backdrop-blur-xl"
    >
      <button
        type="button"
        aria-label="Microphone"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-100/40 bg-white/10 text-emerald-50 transition hover:bg-white/20"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5"
        >
          <path d="M12 15a3 3 0 0 0 3-3V7a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3Z" />
          <path d="M19 11v1a7 7 0 0 1-14 0v-1" />
          <path d="M12 19v3" />
          <path d="M8 22h8" />
        </svg>
      </button>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="w-full bg-transparent text-sm text-emerald-50 outline-none placeholder:text-emerald-100/70 sm:text-base"
        placeholder="Chat với hướng dẫn viên của chúng tôi..."
      />
      <button
        type="submit"
        className="rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300"
      >
        Gửi
      </button>
    </form>
  );
}
