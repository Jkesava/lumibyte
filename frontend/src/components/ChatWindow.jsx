import { useEffect, useState } from "react";
import ChatInput from "./ChatInput";

export default function ChatWindow({ sessionId }) {
  const [chat, setChat] = useState(null);

  useEffect(() => {
    if (sessionId) {
      fetch(`http://localhost:5000/api/sessions/${sessionId}`)
        .then(res => res.json())
        .then(setChat);
    }
  }, [sessionId]);

  function handleAsk(question) {
    fetch(`http://localhost:5000/api/sessions/${sessionId}/questions`, {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    }).then(res => res.json())
      .then(data => {
        setChat(chat => ({
          ...chat,
          history: [...chat.history, { question, answer: data.answer, feedback: null }]
        }));
      });
  }

  function sendFeedback(idx, fb) {
    fetch(`http://localhost:5000/api/sessions/${sessionId}/questions/${idx}/feedback`, {
      method: "POST",
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ feedback: fb }),
    }).then(() => {
      setChat(chat => {
        const history = [...chat.history];
        history[idx].feedback = fb;
        return { ...chat, history };
      });
    });
  }

  if (!sessionId) return null;
  if (!chat) return <div className="flex h-full items-center justify-center text-gray-400">Loading session...</div>;

  return (
    <div className="flex flex-col flex-1 h-full p-4">
      <div className="flex-1 overflow-y-auto space-y-6">
        {chat.history.map((msg, idx) => (
          <div key={idx} className="mb-4">
            <div className="font-semibold text-gray-700 dark:text-gray-200">Q: {msg.question}</div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 my-2 border dark:border-gray-700 shadow-sm transition">
              <div className="text-gray-900 dark:text-gray-100">{msg.answer.description}</div>
              <table className="w-full border-collapse mt-2">
                <tbody>
                  {msg.answer.table.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={j} className="px-2 py-1 border dark:border-gray-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-2 flex items-center">
                <button
                  className={`px-2 py-1 rounded mr-2 text-lg ${msg.feedback === 'like' ? 'bg-green-400' : 'bg-gray-300 dark:bg-gray-600'}`}
                  onClick={() => sendFeedback(idx, "like")}
                  title="Like"
                >👍</button>
                <button
                  className={`px-2 py-1 rounded text-lg ${msg.feedback === 'dislike' ? 'bg-red-400' : 'bg-gray-300 dark:bg-gray-600'}`}
                  onClick={() => sendFeedback(idx, "dislike")}
                  title="Dislike"
                >👎</button>
                {msg.feedback && <span className="ml-2 text-xs">{msg.feedback === 'like' ? 'Liked' : 'Disliked'}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <ChatInput onSend={handleAsk} disabled={!sessionId} />
    </div>
  );
}
