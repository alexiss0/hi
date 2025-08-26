import React from 'react';
import { Calendar, Clock } from 'lucide-react';
import { formatDate, getRelativeTime } from '../utils/dateUtils.js';

const AnnouncementCard = ({ announcement, isAdmin = false, onEdit, onDelete }) => {
  const { title, content, expiryDate, createdAt, _id } = announcement;

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-800 line-clamp-2">
            {title}
          </h3>
          {isAdmin && (
            <div className="flex space-x-2 ml-4">
              <button
                onClick={() => onEdit(announcement)}
                className="text-blue-600 hover:text-blue-800 transition-colors"
                title="Edit announcement"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(_id)}
                className="text-red-600 hover:text-red-800 transition-colors"
                title="Delete announcement"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Content */}
        <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
          {content}
        </p>

        {/* Footer with dates */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Calendar size={16} />
              <span>Posted: {getRelativeTime(createdAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock size={16} />
              <span>Expires: {formatDate(expiryDate)}</span>
            </div>
          </div>
          
          {/* Status badge */}
          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
            new Date(expiryDate) > new Date()
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {new Date(expiryDate) > new Date() ? 'Active' : 'Expired'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementCard; 