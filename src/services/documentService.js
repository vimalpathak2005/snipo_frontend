// services/documentService.js
class DocumentService {
  constructor() {
    // Use proxy in development, direct URL in production
    this.baseURL = import.meta.env.DEV 
      ? '/document-service' 
      : 'https://docservice.lhkmedia.io/api';
  }

  /**
   * Upload file to Document Service
   * @param {File} file - File object to upload
   * @param {string} customPath - Optional custom path
   * @returns {Promise<{url: string, id: number, filename: string, size: number}>}
   */
  async uploadFile(file, customPath = null) {
    const formData = new FormData();
    formData.append('file', file);
    
    // Generate dynamic path with current date
    const now = new Date();
    const pad = n => n.toString().padStart(2, '0');
    const yyyy = now.getFullYear();
    const mm = pad(now.getMonth() + 1);
    const dd = pad(now.getDate());
    
    const filepath = customPath || `test/uploads/${yyyy}/${mm}/${dd}`;
    formData.append('filepath', filepath);
    formData.append('filename', file.name);
    formData.append('sender_domain', 'localhost');

    try {
      console.log('Uploading to:', `${this.baseURL}/upload`);
      
      const response = await fetch(`${this.baseURL}/upload`, {
        method: 'POST',
        // No need to set X-API-Key header here - it's added by the proxy
        body: formData
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Upload failed:', response.status, errorText);
        throw new Error(`Upload failed: ${response.status} ${response.statusText}`);
      }

      const result = await response.json();
      
      if (result.success) {
        return {
          url: result.data.url,
          id: result.data.id,
          filename: result.data.filename,
          original_name: result.data.original_name,
          size: result.data.size,
          path: result.data.path
        };
      } else {
        throw new Error(result.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Document Service upload error:', error);
      throw error;
    }
  }

  /**
   * Validate file against field validation rules
   * @param {File} file - File to validate
   * @param {Object} validation - Field validation rules
   */
  validateFile(file, validation = {}) {
    // Check file type
    if (validation.accept) {
      const acceptedTypes = validation.accept.split(',').map(type => type.trim());
      const fileType = file.type;
      const extension = `.${file.name.split('.').pop()}`;
      
      const isValidType = acceptedTypes.some(type => {
        if (type.includes('*')) {
          const baseType = type.replace('/*', '');
          return fileType.startsWith(baseType);
        }
        return fileType === type || extension === type;
      });

      if (!isValidType) {
        throw new Error(`Invalid file type. Accepted: ${validation.accept}`);
      }
    }

    // Check file size
    if (validation.maxSize) {
      const maxBytes = validation.maxSize * 1024 * 1024; // Convert MB to bytes
      if (file.size > maxBytes) {
        throw new Error(`File size exceeds ${validation.maxSize}MB`);
      }
    }

    return true;
  }
}

export default new DocumentService();