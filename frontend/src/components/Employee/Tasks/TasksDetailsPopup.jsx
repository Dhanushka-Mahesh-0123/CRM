import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2 } from "lucide-react";

export default function TaskDetailsPopup({ isOpen, onClose, taskId }) {
  const [loading, setLoading] = useState(false);
  const [task, setTask] = useState(null);

  useEffect(() => {
    if (!taskId || !isOpen) return;

    console.log("Fetching task details for ID:", taskId);
    setLoading(true);
    fetch(`http://localhost:3000/api/task/single-task/${taskId}`)
      .then((res) => res.json())
      .then((data) => {
        setTask(data.tasks?.[0] || null);
      })
      .catch(() => setTask(null))
      .finally(() => setLoading(false));
  }, [taskId, isOpen]);

  if (!isOpen) return null;

  return (
    // <AnimatePresence>
    //   {isOpen && (
    //     <motion.div
    //       className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
    //       initial={{ opacity: 0 }}
    //       animate={{ opacity: 1 }}
    //       exit={{ opacity: 0 }}
    //       onClick={onClose}
    //     >
    //       <motion.div
    //         className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-full max-w-lg p-6 relative"
    //         initial={{ scale: 0.8, opacity: 0, y: 50 }}
    //         animate={{ scale: 1, opacity: 1, y: 0 }}
    //         exit={{ scale: 0.8, opacity: 0, y: 50 }}
    //         transition={{ type: "spring", stiffness: 200, damping: 20 }}
    //         onClick={(e) => e.stopPropagation()}
    //       >
    //         {/* Close Button */}
    //         <button
    //           onClick={onClose}
    //           className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
    //         >
    //           <X className="w-5 h-5" />
    //         </button>

    //         {/* Title */}
    //         <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4 border-b pb-2">
    //           Task Details
    //         </h2>

    //         {loading ? (
    //           <div className="flex flex-col items-center justify-center py-10">
    //             <Loader2 className="w-6 h-6 animate-spin text-blue-500 mb-2" />
    //             <p className="text-gray-500 text-sm">Loading task details...</p>
    //           </div>
    //         ) : task ? (
    //           <div className="space-y-3">
    //             <div>
    //               <p className="text-sm text-gray-500 dark:text-gray-400">
    //                 <strong>Title:</strong>
    //               </p>
    //               <p className="font-medium text-gray-800 dark:text-gray-100">
    //                 {task.task_title || "Untitled"}
    //               </p>
    //             </div>

    //             <div>
    //               <p className="text-sm text-gray-500 dark:text-gray-400">
    //                 <strong>Project:</strong>
    //               </p>
    //               <p className="font-medium text-gray-800 dark:text-gray-100">
    //                 {task.pro_title || "—"}
    //               </p>
    //             </div>

    //             <div>
    //               <p className="text-sm text-gray-500 dark:text-gray-400">
    //                 <strong>Status:</strong>
    //               </p>
    //               <span className="inline-block px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300">
    //                 {task.tsk_sta_name}
    //               </span>
    //             </div>

    //             <div>
    //               <p className="text-sm text-gray-500 dark:text-gray-400">
    //                 <strong>Priority:</strong>
    //               </p>
    //               <span className="inline-block px-2 py-1 text-xs rounded-full bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300">
    //                 {task.tsk_pri_name}
    //               </span>
    //             </div>

    //             <div>
    //               <p className="text-sm text-gray-500 dark:text-gray-400">
    //                 <strong>Message:</strong>
    //               </p>
    //               <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap">
    //                 {task.task_message || "No message"}
    //               </p>
    //             </div>

    //             {task.task_reply_message && (
    //               <div>
    //                 <p className="text-sm text-gray-500 dark:text-gray-400">
    //                   <strong>Reply:</strong>
    //                 </p>
    //                 <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap">
    //                   {task.task_reply_message}
    //                 </p>
    //               </div>
    //             )}
    //           </div>
    //         ) : (
    //           <p className="text-center text-gray-500 dark:text-gray-400 py-6">
    //             Task not found.
    //           </p>
    //         )}

    //         {/* Footer Buttons */}
    //         {!loading && task && (
    //           <div className="flex justify-end gap-3 mt-6 border-t pt-4">
    //             <button
    //               onClick={onClose}
    //               className="px-4 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
    //             >
    //               Close
    //             </button>
    //             {/* <button
    //               onClick={() => alert("Task marked as read!")}
    //               className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
    //             >
    //               Mark as Read
    //             </button> */}
    //           </div>
    //         )}
    //       </motion.div>
    //     </motion.div>
    //   )}
    // </AnimatePresence>
    <AnimatePresence>
  {isOpen && (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl w-full max-w-lg p-6 relative"
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-4 border-b pb-2">
          Task Details
        </h2>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-10">
            <Loader2 className="w-6 h-6 animate-spin text-blue-500 mb-2" />
            <p className="text-gray-500 text-sm">Loading task details...</p>
          </div>
        ) : task ? (
          <div className="space-y-4">
            {/* Title */}
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Title</p>
              <p className="font-semibold text-gray-900 dark:text-gray-100">{task.task_title || 'Untitled'}</p>
            </div>

            {/* Project */}
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Project</p>
              <p className="text-gray-800 dark:text-gray-200">{task.pro_title || '—'}</p>
            </div>

            {/* Status & Priority */}
            <div className="flex items-center gap-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Status</p>
                <span
                  className={`inline-block px-2 py-1 text-xs font-medium rounded-full 
                    ${
                      task.tsk_sta_name === 'Done'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                        : task.tsk_sta_name === 'On Going'
                        ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}
                >
                  {task.tsk_sta_name}
                </span>
              </div>

              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Priority</p>
                <span
                  className={`inline-block px-2 py-1 text-xs font-medium rounded-full 
                    ${
                      task.tsk_pri_name === 'High'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                        : task.tsk_pri_name === 'Medium'
                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                        : 'bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                    }`}
                >
                  {task.tsk_pri_name}
                </span>
              </div>
            </div>

            {/* Message */}
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Message</p>
              <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap">
                {task.task_message || 'No message provided.'}
              </p>
            </div>

            {/* Reply (if exists) */}
            {task.task_reply_message && (
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Reply</p>
                <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap">
                  {task.task_reply_message}
                </p>
              </div>
            )}

            {/* Dates */}
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500 dark:text-gray-400 border-t pt-3">
              <div>
                <strong>Created:</strong>{' '}
                {new Date(task.create_at).toLocaleString('en-US', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </div>
              {task.reply_updated_at && (
                <div>
                  <strong>Last Updated:</strong>{' '}
                  {new Date(task.reply_updated_at).toLocaleString('en-US', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </div>
              )}
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500 dark:text-gray-400 py-6">Task not found.</p>
        )}

        {/* Footer Buttons */}
        {!loading && task && (
          <div className="flex justify-end gap-3 mt-6 border-t pt-4">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            >
              Close
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>

  );
}
