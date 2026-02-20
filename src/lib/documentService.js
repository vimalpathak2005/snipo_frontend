// src/lib/documentService.js
import { toast } from 'sonner';

// Use Vite's environment variables
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

class DocumentService {
  constructor() {
    this.baseUrl = `${API_BASE_URL}/api/documents`;
  }

  async uploadFile(file, metadata = {}) {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('metadata', JSON.stringify(metadata));

      const response = await fetch(`${this.baseUrl}/upload`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Upload failed');
      }

      return {
        success: true,
        data: result,
      };
    } catch (error) {
      console.error('Upload error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async getDocument(id) {
    try {
      const response = await fetch(`${this.baseUrl}/${id}`);
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to fetch document');
      }

      return {
        success: true,
        data: result,
      };
    } catch (error) {
      console.error('Fetch error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async deleteDocument(id) {
    try {
      const response = await fetch(`${this.baseUrl}/${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Delete failed');
      }

      return {
        success: true,
        data: result,
      };
    } catch (error) {
      console.error('Delete error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }
}

export const documentService = new DocumentService();