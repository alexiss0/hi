import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit, 
  Trash2, 
  Download, 
  FileText,
  File,
  Image,
  Video,
  Archive,
  X,
  Save,
  Upload,
  AlertCircle,
  FolderOpen,
  Calendar,
  User
} from 'lucide-react';
import toast from 'react-hot-toast';

const ManageDocuments = () => {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'School Calendar 2024',
      category: 'Academic',
      type: 'PDF',
      size: '2.4 MB',
      uploadedBy: 'Admin User',
      uploadDate: '2024-01-15',
      description: 'Complete school calendar for the academic year 2024'
    },
    {
      id: 2,
      name: 'Student Handbook',
      category: 'Policies',
      type: 'PDF',
      size: '1.8 MB',
      uploadedBy: 'Admin User',
      uploadDate: '2024-01-10',
      description: 'Comprehensive student handbook with all policies and procedures'
    },
    {
      id: 3,
      name: 'Staff Meeting Notes',
      category: 'Administrative',
      type: 'DOC',
      size: '156 KB',
      uploadedBy: 'Principal',
      uploadDate: '2024-01-12',
      description: 'Minutes from the latest staff meeting'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    file: null
  });

  const categories = ['Academic', 'Policies', 'Administrative', 'Financial', 'Events', 'Other'];
  const fileTypes = ['PDF', 'DOC', 'XLS', 'PPT', 'Image', 'Video', 'Other'];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (editingDocument) {
      // Update existing document
      const updatedDocuments = documents.map(doc => 
        doc.id === editingDocument.id 
          ? { ...doc, ...formData, uploadDate: new Date().toISOString().split('T')[0] }
          : doc
      );
      setDocuments(updatedDocuments);
      toast.success('Document updated successfully');
    } else {
      // Add new document
      const newDocument = {
        id: Date.now(),
        ...formData,
        type: formData.file ? formData.file.name.split('.').pop().toUpperCase() : 'Unknown',
        size: formData.file ? `${(formData.file.size / 1024 / 1024).toFixed(1)} MB` : '0 KB',
        uploadedBy: 'Admin User',
        uploadDate: new Date().toISOString().split('T')[0]
      };
      setDocuments([newDocument, ...documents]);
      toast.success('Document uploaded successfully');
    }
    
    resetForm();
    setShowForm(false);
  };

  const handleEdit = (document) => {
    setEditingDocument(document);
    setFormData({
      name: document.name,
      category: document.category,
      description: document.description,
      file: null
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      setDocuments(documents.filter(doc => doc.id !== id));
      toast.success('Document deleted successfully');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      description: '',
      file: null
    });
    setEditingDocument(null);
  };

  const cancelForm = () => {
    resetForm();
    setShowForm(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, file });
    }
  };

  const getFileIcon = (type) => {
    switch (type) {
      case 'PDF':
        return <FileText className="w-8 h-8 text-red-500" />;
      case 'DOC':
        return <File className="w-8 h-8 text-blue-500" />;
      case 'XLS':
        return <File className="w-8 h-8 text-green-500" />;
      case 'PPT':
        return <File className="w-8 h-8 text-orange-500" />;
      case 'Image':
        return <Image className="w-8 h-8 text-purple-500" />;
      case 'Video':
        return <Video className="w-8 h-8 text-indigo-500" />;
      default:
        return <Archive className="w-8 h-8 text-gray-500" />;
    }
  };

  // Filter documents
  const filteredDocuments = documents.filter(document => {
    const matchesSearch = document.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         document.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = filterCategory === 'all' || document.category === filterCategory;
    const matchesType = filterType === 'all' || document.type === filterType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Manage Documents</h1>
            <p className="text-gray-600 mt-2">Upload, organize, and manage school documents</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 sm:mt-0 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="w-5 h-5" />
            <span>Upload Document</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            
            <div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                {fileTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            
            <div className="text-right">
              <span className="text-sm text-gray-600">
                {filteredDocuments.length} document{filteredDocuments.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Document Upload Form */}
        {showForm && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingDocument ? 'Edit Document' : 'Upload New Document'}
              </h2>
              <button
                onClick={cancelForm}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Document Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter document name"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Select category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter document description"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {editingDocument ? 'Replace File (Optional)' : 'Upload File *'}
                </label>
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.gif,.mp4,.avi,.mov"
                  required={!editingDocument}
                />
                <p className="text-sm text-gray-500 mt-1">
                  Supported formats: PDF, DOC, XLS, PPT, Images, Videos (Max: 50MB)
                </p>
              </div>
              
              <div className="flex items-center justify-end space-x-4 pt-4">
                <button
                  type="button"
                  onClick={cancelForm}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2"
                >
                  <Save className="w-5 h-5" />
                  <span>{editingDocument ? 'Update' : 'Upload'} Document</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Documents List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              {filteredDocuments.length} Document{filteredDocuments.length !== 1 ? 's' : ''}
            </h2>
          </div>
          
          <div className="p-6">
            {filteredDocuments.length === 0 ? (
              <div className="text-center py-16">
                <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  {searchTerm || filterCategory !== 'all' || filterType !== 'all' ? 'No matching documents' : 'No documents yet'}
                </h3>
                <p className="text-gray-500 mb-6">
                  {searchTerm || filterCategory !== 'all' || filterType !== 'all' 
                    ? 'Try adjusting your search or filter criteria.'
                    : 'Upload your first document to get started.'
                  }
                </p>
                {!searchTerm && filterCategory === 'all' && filterType === 'all' && (
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Upload Document
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDocuments.map((document) => (
                  <div key={document.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        {getFileIcon(document.type)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                          {document.name}
                        </h3>
                        
                        <div className="space-y-2 text-sm text-gray-600 mb-4">
                          <div className="flex items-center space-x-2">
                            <FolderOpen className="w-4 h-4" />
                            <span>{document.category}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <File className="w-4 h-4" />
                            <span>{document.type} • {document.size}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <User className="w-4 h-4" />
                            <span>{document.uploadedBy}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>{document.uploadDate}</span>
                          </div>
                        </div>
                        
                        {document.description && (
                          <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                            {document.description}
                          </p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-end space-x-2 mt-4 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => {
                          toast.success('Download functionality coming soon');
                        }}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(document)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(document.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageDocuments; 