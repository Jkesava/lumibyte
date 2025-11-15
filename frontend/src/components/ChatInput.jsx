import { useState } from "react";

export default function ChatInput({ onSend, disabled }) {
  const [val, setVal] = useState("");
  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        if (val.trim()) {
          onSend(val);
          setVal("");
        }
      }}
      className="flex w-full mt-2"
    >
      <input
        className="flex-1 px-3 py-2 border dark:bg-gray-800 dark:text-white rounded-l focus:outline-none focus:ring-2 focus:ring-blue-300"
        placeholder="Type your question..."
        value={val}
        onChange={e => setVal(e.target.value)}
        disabled={disabled}
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-700 transition text-white px-4 py-2 rounded-r"
        disabled={disabled || !val.trim()}
      >Send</button>
    </form>
  );
}
