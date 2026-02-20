// src/components/ui/ProfilePhotoUpload.jsx
import React, { useState, useCallback, useEffect } from 'react';
import { Upload, X, User, Loader, AlertCircle, CheckCircle, Camera } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { userAPI } from '@/lib/api';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const ProfilePhotoUpload = ({ 
  currentPhoto, 
  userName, 
  onPhotoChange,
  size = 'lg',
  showUploadHint = true,
  editable = true
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [preview, setPreview] = useState(currentPhoto);
  const [progress, setProgress] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    console.log('📸 ProfilePhotoUpload - currentPhoto changed:', currentPhoto);
    setPreview(currentPhoto);
    setImageError(false);
  }, [currentPhoto]);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const validateFile = (file) => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      throw new Error('Please select a valid image file (JPEG, PNG, WEBP, GIF)');
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new Error('File size must be less than 5MB');
    }
    return true;
  };

  const handleFileSelect = useCallback(async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      validateFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        console.log('🖼️ Preview created');
        setPreview(e.target.result);
        setImageError(false);
      };
      reader.readAsDataURL(file);

      setUploading(true);
      setError('');
      setProgress(0);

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

      // Upload to backend
      console.log('📤 Starting profile photo upload...');
      const result = await userAPI.uploadProfilePhoto(file);
      console.log('📥 Upload result:', result);
      
      clearInterval(progressInterval);
      setProgress(100);

      if (result.success) {
        toast.success('Profile photo updated successfully');
        onPhotoChange?.(result.data.profilePhoto);
        setTimeout(() => setProgress(0), 1000);
      } else {
        throw new Error(result.error || 'Upload failed');
      }

    } catch (err) {
      console.error('❌ Upload error:', err);
      setError(err.message);
      setPreview(currentPhoto);
      toast.error(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }, [currentPhoto, onPhotoChange]);

  const handleRemove = useCallback(async () => {
    try {
      setUploading(true);
      const result = await userAPI.removeProfilePhoto();
      
      if (result.success) {
        setPreview(null);
        onPhotoChange?.(null);
        toast.success('Profile photo removed');
      }
    } catch (error) {
      console.error('❌ Remove error:', error);
      toast.error('Failed to remove profile photo');
    } finally {
      setUploading(false);
    }
  }, [onPhotoChange]);

  const handleImageError = () => {
    console.log('❌ Image failed to load:', preview);
    setImageError(true);
  };

  const sizeClasses = {
    sm: 'h-16 w-16',
    md: 'h-20 w-20',
    lg: 'h-24 w-24',
    xl: 'h-32 w-32',
    '2xl': 'h-40 w-40'
  };

  const fontSizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
    '2xl': 'text-4xl'
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <div 
        className="relative group"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <Avatar className={cn(
          sizeClasses[size],
          "border-4 border-background shadow-lg ring-2 ring-primary/20 transition-all duration-300",
          editable && "cursor-pointer hover:ring-primary/40"
        )}>
          {preview && !imageError ? (
            <AvatarImage 
              src={preview} 
              alt={userName}
              className="object-cover"
              onError={handleImageError}
            />
          ) : null}
          <AvatarFallback className={cn(
            "bg-gradient-to-br from-primary to-accent text-white font-semibold",
            fontSizeClasses[size]
          )}>
            {getInitials(userName)}
          </AvatarFallback>
        </Avatar>

        {/* Upload Overlay */}
        {editable && !uploading && (
          <div className={cn(
            "absolute inset-0 flex items-center justify-center rounded-full transition-all duration-300",
            isHovering ? "opacity-100" : "opacity-0",
            "bg-black/50 backdrop-blur-sm"
          )}>
            <label className="cursor-pointer p-2 bg-white rounded-full hover:bg-gray-100 transition-colors shadow-lg">
              <input
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
                onChange={handleFileSelect}
                className="hidden"
                disabled={uploading}
              />
              <Camera className="w-5 h-5 text-gray-700" />
            </label>
            
            {preview && (
              <button
                onClick={handleRemove}
                className="ml-2 p-2 bg-white rounded-full hover:bg-red-100 transition-colors shadow-lg"
                title="Remove profile photo"
              >
                <X className="w-5 h-5 text-red-600" />
              </button>
            )}
          </div>
        )}

        {/* Upload Progress */}
        {uploading && progress > 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-black/75 rounded-full p-3 backdrop-blur-sm">
              <div className="relative">
                <Loader className="w-8 h-8 text-white animate-spin" />
                <span className="absolute inset-0 flex items-center justify-center text-xs text-white font-medium">
                  {progress}%
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 p-2 rounded-md">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Image Error Message */}
      {imageError && preview && (
        <div className="flex items-center gap-1.5 text-xs text-yellow-600 bg-yellow-50 p-2 rounded-md">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          <span>Failed to load image. Using initials instead.</span>
        </div>
      )}

      {/* Upload Hint */}
      {editable && showUploadHint && !uploading && !preview && (
        <p className="text-xs text-muted-foreground">
          Click to upload profile photo (max 5MB)
        </p>
      )}
    </div>
  );
};

export default ProfilePhotoUpload;