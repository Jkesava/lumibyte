import { useState } from "react";

export default function Sidebar({ sessions, onSelect, selected, onNewChat }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className={`transition-width duration-200 ${collapsed ? 'w-14' : 'w-64'} min-h-full bg-white dark:bg-gray-800 shadow-lg flex flex-col relative`}>
      <button
        onClick={() => setCollapsed(v => !v)}
        className="absolute top-2 right-2 p-1 rounded bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
        title={collapsed ? "Expand" : "Collapse"}>
        {collapsed ? '➡️' : '⬅️'}
      </button>
      {!collapsed && (
        <div className="flex flex-col h-full pt-8 px-4">
          <button onClick={onNewChat}
            className="mb-4 p-2 w-full bg-blue-600 hover:bg-blue-700 text-white rounded shadow">
            + New Chat
          </button>
          <div className="text-xs font-semibold mb-2 text-gray-500 dark:text-gray-400">Sessions</div>
          <div className="overflow-y-auto flex-1">
            {sessions.map(sess => (
              <div
                className={`${selected === sess.id
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-100"} rounded px-3 py-2 cursor-pointer mb-2 text-sm transition`}
                key={sess.id}
                onClick={() => onSelect(sess.id)}
              >
                {sess.title || "New Chat"}
              </div>
            ))}
          </div>
          <div className="mt-8 p-2 text-gray-400 text-xs border-t dark:border-gray-700">
            <div>User: mock_user@test.com</div>
          </div>
        </div>
      )}
      {collapsed && <div className="pt-12 flex flex-col items-center">
        <button onClick={onNewChat}
          className="mb-4 p-2 bg-blue-600 text-white rounded shadow text-xs">
          +
        </button>
        <div className="text-xs text-gray-500 dark:text-gray-400">Sessions</div>
      </div>}
    </div>
  );
}
