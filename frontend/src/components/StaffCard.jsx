import React from 'react';
import { Mail, Phone, Edit, Trash2 } from 'lucide-react';

const StaffCard = ({ staff, isAdmin = false, onEdit, onDelete }) => {
  const { name, title, bio, email, phone, photo, _id } = staff;

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-200 overflow-hidden">
      {/* Photo section */}
      <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
        {photo ? (
          <img 
            src={photo} 
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-white text-6xl font-bold">
            {name.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      {/* Content section */}
      <div className="p-6">
        {/* Header with admin actions */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-1">
              {name}
            </h3>
            <p className="text-blue-600 font-medium">
              {title}
            </p>
          </div>
          
          {isAdmin && (
            <div className="flex space-x-2">
              <button
                onClick={() => onEdit(staff)}
                className="text-blue-600 hover:text-blue-800 transition-colors p-1"
                title="Edit staff member"
              >
                <Edit size={18} />
              </button>
              <button
                onClick={() => onDelete(_id)}
                className="text-red-600 hover:text-red-800 transition-colors p-1"
                title="Delete staff member"
              >
                <Trash2 size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Bio */}
        <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
          {bio}
        </p>

        {/* Contact info */}
        <div className="space-y-2">
          {email && (
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Mail size={16} className="text-blue-500" />
              <span>{email}</span>
            </div>
          )}
          {phone && (
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Phone size={16} className="text-blue-500" />
              <span>{phone}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffCard; 