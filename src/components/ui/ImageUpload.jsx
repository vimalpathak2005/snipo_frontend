// src/components/ui/ImageUpload.jsx
import React, { useState, useCallback } from 'react';
import { Upload, X, Image as ImageIcon, AlertCircle, CheckCircle, Loader } from 'lucide-react';

const ImageUpload = ({ 
  value, 
  onChange, 
  onRemove,
  aspectRatio = '16:9',
  maxSize = 5, // MB
  circle = false,
  className = ''
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);

  const validateFile = (file) => {
    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error(`Invalid file type. Allowed: JPG, PNG, GIF, WEBP, SVG`);
    }

    // Check file size (convert MB to bytes)
    if (file.size > maxSize * 1024 * 1024) {
      throw new Error(`File size exceeds ${maxSize}MB`);
    }

    return true;
  };

  const uploadToDocumentService = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    // Generate dynamic path with current date
    const now = new Date();
    const pad = n => n.toString().padStart(2, '0');
    const yyyy = now.getFullYear();
    const mm = pad(now.getMonth() + 1);
    const dd = pad(now.getDate());
    const filepath = `test/uploads/${yyyy}/${mm}/${dd}`;
    formData.append('filepath', filepath);
    
    // Use original filename
    formData.append('filename', file.name);
    formData.append('sender_domain', window.location.hostname || 'localhost');

    try {
      const response = await fetch('https://docservice.lhkmedia.io/api/upload', {
        method: 'POST',
        headers: {
          'X-API-Key': 'LhkM3d1a_S3cur3_AP1_K3y_2025_Pr0duct10n_x7Y9'
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result = await response.json();
      
      if (result.success) {
        return result.data.url; // Return the full URL for database storage
      } else {
        throw new Error(result.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      throw error;
    }
  };

  const handleFileChange = useCallback(async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setError('');
      setProgress(0);
      
      // Validate file
      validateFile(file);
      
      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Upload to Document Service API
      const imageUrl = await uploadToDocumentService(file);
      
      clearInterval(progressInterval);
      setProgress(100);
      
      // Pass the URL to parent component
      onChange(imageUrl);
      
      // Reset progress after success
      setTimeout(() => setProgress(0), 1000);
      
    } catch (err) {
      setError(err.message);
      console.error('Upload error:', err);
    } finally {
      setUploading(false);
      // Clear the input
      e.target.value = '';
    }
  }, [onChange, maxSize]);

  const handleRemove = useCallback(() => {
    onRemove();
    setError('');
  }, [onRemove]);

  return (
    <div className={`w-full ${className}`}>
      {value ? (
        // Image Preview
        <div className="relative group">
          <div className={`
            relative overflow-hidden bg-gray-100 border-2 border-gray-200 rounded-lg
            ${circle ? 'rounded-full w-24 h-24' : aspectRatio === '1:1' ? 'aspect-square' : 'aspect-video'}
          `}>
            <img
              src={value}
              alt="Upload preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x225?text=Image+Not+Found';
              }}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <button
                onClick={handleRemove}
                className="p-2 bg-white rounded-full hover:bg-red-50 transition-colors"
                title="Remove image"
              >
                <X className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>
          
          {/* Image URL (for debugging) */}
          <p className="text-xs text-gray-500 mt-2 truncate max-w-full">
            {value}
          </p>
        </div>
      ) : (
        // Upload Area
        <div className={`
          relative border-2 border-dashed rounded-lg p-6
          transition-all hover:border-purple-400 hover:bg-purple-50/50
          ${error ? 'border-red-300 bg-red-50/50' : 'border-gray-300 bg-gray-50'}
          ${circle ? 'rounded-full w-24 h-24 p-0 flex items-center justify-center' : ''}
        `}>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          />
          
          <div className={`flex flex-col items-center justify-center text-center
            ${circle ? 'w-full h-full' : ''}
          `}>
            {uploading ? (
              <>
                <Loader className="w-8 h-8 text-purple-600 animate-spin mb-2" />
                <div className="w-full max-w-xs mt-2">
                  <div className="bg-gray-200 rounded-full h-1.5 mb-2">
                    <div 
                      className="bg-purple-600 h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-600">Uploading... {progress}%</span>
                </div>
              </>
            ) : (
              <>
                {circle ? (
                  <ImageIcon className="w-8 h-8 text-gray-400" />
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <p className="text-sm font-medium text-gray-700">
                      Click to upload
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      PNG, JPG, WEBP up to {maxSize}MB
                    </p>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      )}
      
      {/* Error Message */}
      {error && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-2 rounded-md">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      
      {/* Success Message (for upload) */}
      {value && !uploading && !error && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-green-600 bg-green-50 p-2 rounded-md">
          <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Image uploaded successfully</span>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;