import React, { useState } from "react";
import { useFrappeGetCall, useFrappePostCall } from "frappe-react-sdk";

interface NotificationLog {
  name: string;
  subject: string;
  email_content?: string;
  document_type: string;
  document_name: string;
  read: number;
  creation: string;
}

const Notifications: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Fetch notifications
  const { data, mutate } = useFrappeGetCall<{ message: { notification_logs: NotificationLog[] } }>(
    "frappe.desk.doctype.notification_log.notification_log.get_notification_logs",
    { limit: 20 },
    "notifications"
  );

  const notifications = data?.message?.notification_logs || [];
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Mark as read
  const { call: markAsRead } = useFrappePostCall(
    "frappe.desk.doctype.notification_log.notification_log.mark_as_read"
  );

  const handleMarkAsRead = async (name: string) => {
    await markAsRead({ docname: name });
    mutate();
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-10 h-10 flex items-center justify-center text-slate-400 hover:bg-slate-50 rounded-full transition-colors"
      >
        <i className="fas fa-bell text-lg"></i>
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden z-50 transition-colors">
          <div className="p-3 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Notifications</h3>
            {unreadCount > 0 && (
              <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-full">
                {unreadCount} New
              </span>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {notifications.length > 0 ? (
              <div className="divide-y divide-slate-50 dark:divide-slate-700">
                {notifications.map((note) => (
                  <div
                    key={note.name}
                    className={`p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
                      !note.read ? "bg-blue-50/50 dark:bg-blue-900/10" : ""
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex-1">
                        <p className="text-xs font-medium text-slate-800 dark:text-slate-200 line-clamp-2">
                          {note.subject}
                        </p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1">
                          {note.document_type} • {note.document_name}
                        </p>
                      </div>
                      {!note.read && (
                        <button
                          onClick={() => handleMarkAsRead(note.name)}
                          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                          title="Mark as read"
                        >
                          <i className="fas fa-check-circle text-xs"></i>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-slate-400 dark:text-slate-500">
                <i className="fas fa-bell-slash text-2xl mb-2 text-slate-200 dark:text-slate-700"></i>
                <p className="text-xs">No notifications</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;
