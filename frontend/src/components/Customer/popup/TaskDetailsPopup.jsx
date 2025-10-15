import { useState, useEffect } from 'react';
import { X, Calendar, Flag, Briefcase, MessageSquare } from 'lucide-react';

export default function TaskDetailsPopup({ isOpen, onClose, taskId }) {
  const [taskData, setTaskData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen && taskId) {
      fetchTaskDetails();
    }
  }, [isOpen, taskId]);

  const fetchTaskDetails = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`http://localhost:3000/api/task/single-task/${taskId}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch task details');
      }
      
      const data = await response.json();
      setTaskData(data.tasks[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'High': return 'bg-red-100 text-red-800 border-red-300';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'Done': return 'bg-green-100 text-green-800 border-green-300';
      case 'In Progress': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Pending': return 'bg-orange-100 text-orange-800 border-orange-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {loading ? (
          <div className="p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-gray-600">Loading task details...</p>
          </div>
        ) : error ? (
          <div className="p-6">
            <div className="bg-red-50 border border-red-300 text-red-800 px-4 py-3 rounded-lg mb-4">
              <p className="font-semibold">Error:</p>
              <p>{error}</p>
            </div>
            <button
              onClick={onClose}
              className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              Cancel
            </button>
          </div>
        ) : taskData ? (
          <>
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-xl">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">{taskData.task_title}</h2>
                  <div className="flex items-center gap-2 text-indigo-100">
                    <Briefcase size={16} />
                    <span className="text-sm">{taskData.pro_title}</span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition duration-200"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Status and Priority */}
              <div className="flex gap-3">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getStatusColor(taskData.tsk_sta_name)}`}>
                  {taskData.tsk_sta_name}
                </span>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold border flex items-center gap-2 ${getPriorityColor(taskData.tsk_pri_name)}`}>
                  <Flag size={16} />
                  {taskData.tsk_pri_name} Priority
                </span>
              </div>

              {/* Task Message */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h3 className="text-sm font-semibold text-gray-600 mb-2 flex items-center gap-2">
                  <MessageSquare size={18} />
                  Task Description
                </h3>
                <p className="text-gray-800">{taskData.task_message}</p>
              </div>

              {/* Reply Message */}
              {taskData.task_reply_message && (
                <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                  <h3 className="text-sm font-semibold text-indigo-600 mb-2 flex items-center gap-2">
                    <MessageSquare size={18} />
                    Reply Message
                  </h3>
                  <p className="text-gray-800">{taskData.task_reply_message}</p>
                </div>
              )}

              {/* Metadata */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Calendar size={18} />
                    <span className="text-sm font-semibold">Created At</span>
                  </div>
                  <p className="text-gray-800 ml-6">{formatDate(taskData.create_at)}</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 text-gray-600 mb-1">
                    <Calendar size={18} />
                    <span className="text-sm font-semibold">Last Updated</span>
                  </div>
                  <p className="text-gray-800 ml-6">{formatDate(taskData.reply_updated_at)}</p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="flex items-center justify-between text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                <span>Task ID: <span className="font-semibold text-gray-800">#{taskData.task_id}</span></span>
                <span>Project ID: <span className="font-semibold text-gray-800">#{taskData.project_id}</span></span>
                <span className={`px-3 py-1 rounded-full ${taskData.is_read === 0 ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                  {taskData.is_read === 0 ? 'Unread' : 'Read'}
                </span>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-6 py-4 rounded-b-xl border-t border-gray-200">
              <button
                onClick={onClose}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md"
              >
                Cancel
              </button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}