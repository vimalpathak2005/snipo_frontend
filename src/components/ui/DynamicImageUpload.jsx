// src/components/ui/DynamicImageUpload.jsx
import React, { useState, useCallback, useEffect } from 'react';
import { Upload, X, Image as ImageIcon, AlertCircle, CheckCircle, Loader, Link as LinkIcon } from 'lucide-react';
import documentService from '../../services/documentService';

const DynamicImageUpload = ({
  value,
  onChange,
  onRemove,
  field,
  sectionId,
  className = '',
  circle = false
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);
  const [useUrl, setUseUrl] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [previewUrl, setPreviewUrl] = useState(value || '');

  // Get validation rules from field
  const validation = field?.validation || {};
  const galleryOptions = field?.galleryOptions || {};
  const aspectRatio = galleryOptions.aspectRatio || '16:9';
  const maxSize = validation.maxSize || 5;
  const accept = validation.accept || 'image/jpeg,image/png,image/gif,image/webp,image/svg+xml';

  // Sync with external value
  useEffect(() => {
    setPreviewUrl(value || '');
  }, [value]);

  useEffect(() => {
    if (previewUrl && previewUrl.startsWith('http')) {
      setUseUrl(true);
      setUrlInput(previewUrl);
    }
  }, [previewUrl]);

  const handleFileChange = useCallback(async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      setError('');
      setProgress(0);
      
      // Validate file using the service
      documentService.validateFile(file, validation);
      
      // Simulate progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Upload using the service
      const result = await documentService.uploadFile(file, {
        validation,
        sectionId,
        fieldId: field?.id
      });
      
      clearInterval(progressInterval);
      setProgress(100);
      
      console.log('Upload result:', result);
      
      // FIX: Extract the URL properly - result could be an object with url property or a string
      let imageUrl = '';
      
      if (typeof result === 'string') {
        // If it's already a string, use it directly
        imageUrl = result;
      } else if (result && typeof result === 'object') {
        // If it's an object, try to get the url property
        imageUrl = result.url || result.data?.url || '';
      }
      
      // Clean up the URL - remove any [object Object] that might have been concatenated
      imageUrl = imageUrl.replace('[object Object]', '');
      
      console.log('Extracted URL:', imageUrl);
      
      if (imageUrl && imageUrl.startsWith('http')) {
        setPreviewUrl(imageUrl);
        onChange(imageUrl);
      } else {
        console.error('Invalid URL:', imageUrl);
        throw new Error('Invalid image URL returned from server');
      }
      
      setTimeout(() => setProgress(0), 1000);
      
    } catch (err) {
      setError(err.message);
      console.error('Upload error:', err);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }, [onChange, validation, sectionId, field]);

  const handleUrlSubmit = () => {
    if (urlInput) {
      setPreviewUrl(urlInput);
      onChange(urlInput);
      setUseUrl(false);
    }
  };

  const handleRemove = useCallback(() => {
    setPreviewUrl('');
    setUrlInput('');
    setError('');
    onRemove?.();
  }, [onRemove]);

  // Determine container classes based on circle prop
  const containerClasses = circle 
    ? 'w-24 h-24 rounded-full overflow-hidden' 
    : `w-full ${aspectRatio === '1:1' ? 'aspect-square' : 
        aspectRatio === '4:3' ? 'aspect-[4/3]' : 
        aspectRatio === '3:2' ? 'aspect-[3/2]' : 
        aspectRatio === '21:9' ? 'aspect-[21/9]' : 
        'aspect-video'}`;

  return (
    <div className={`w-full ${className}`}>
      {previewUrl ? (
        // Image Preview
        <div className="relative group">
          <div className={`relative overflow-hidden bg-gray-100 border-2 border-gray-200 rounded-lg ${containerClasses}`}>
            <img
              src={previewUrl}
              alt={field?.label || 'Upload preview'}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x225?text=Image+Not+Found';
              }}
            />
            
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <button
                onClick={handleRemove}
                className="p-2 bg-white rounded-full hover:bg-red-50 transition-colors"
                title="Remove image"
                type="button"
              >
                <X className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>
          
          {/* File info */}
          <div className="mt-2 text-xs text-gray-500 truncate">
            <span className="font-medium">URL:</span> {previewUrl}
          </div>
        </div>
      ) : (
        // Upload Area
        <div className="space-y-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setUseUrl(false)}
              className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-colors ${
                !useUrl 
                  ? 'bg-purple-100 text-purple-700 border-2 border-purple-300' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Upload className="w-4 h-4 inline mr-2" />
              Upload File
            </button>
            <button
              type="button"
              onClick={() => setUseUrl(true)}
              className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-colors ${
                useUrl 
                  ? 'bg-purple-100 text-purple-700 border-2 border-purple-300' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <LinkIcon className="w-4 h-4 inline mr-2" />
              Use URL
            </button>
          </div>

          {useUrl ? (
            // URL Input Mode
            <div className="flex gap-2">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://example.com/image.jpg"
                className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
              <button
                type="button"
                onClick={handleUrlSubmit}
                disabled={!urlInput}
                className="px-4 py-2.5 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Add
              </button>
            </div>
          ) : (
            // File Upload Mode
            <div className={`
              relative border-2 border-dashed rounded-lg p-6
              transition-all hover:border-purple-400 hover:bg-purple-50/50
              ${circle ? 'w-24 h-24 p-0 flex items-center justify-center' : ''}
              ${error ? 'border-red-300 bg-red-50/50' : 'border-gray-300 bg-gray-50'}
            `}>
              <input
                type="file"
                accept={accept}
                onChange={handleFileChange}
                disabled={uploading}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
              />
              
              <div className={`flex flex-col items-center justify-center text-center ${circle ? 'w-full h-full' : ''}`}>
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
                      <span className="text-xs text-gray-600">
                        Uploading... {progress}%
                      </span>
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
                          Click to upload {field?.label?.toLowerCase()}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {accept.split(',').map(type => 
                            type.split('/').pop().toUpperCase()
                          ).join(', ')} up to {maxSize}MB
                        </p>
                      </>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Error Message */}
      {error && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-2 rounded-md">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
      
      {/* Success Message */}
      {previewUrl && !uploading && !error && (
        <div className="mt-2 flex items-center gap-1.5 text-xs text-green-600 bg-green-50 p-2 rounded-md">
          <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Image uploaded successfully</span>
        </div>
      )}
      
      {/* Help Text */}
      {field?.helpText && !error && !previewUrl && (
        <p className="mt-1 text-xs text-gray-500">
          {field.helpText}
        </p>
      )}
    </div>
  );
};

export default DynamicImageUpload;