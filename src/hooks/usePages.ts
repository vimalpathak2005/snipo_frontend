// src/hooks/usePages.ts
import { useState, useCallback } from 'react';
import { pagesAPI } from '@/lib/api/pages';
import { Page, Template, CreatePageDto, UpdatePageDto } from '@/types/pages';
import { toast } from 'sonner';

export function usePages() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createPage = useCallback(async (data: CreatePageDto) => {
    try {
      setLoading(true);
      setError(null);
      const page = await pagesAPI.createPage(data);
      toast.success('Page created successfully');
      return page;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to create page';
      setError(message);
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const updatePage = useCallback(async (id: string, data: UpdatePageDto) => {
    try {
      setLoading(true);
      setError(null);
      const page = await pagesAPI.updatePage(id, data);
      toast.success('Page updated successfully');
      return page;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to update page';
      setError(message);
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deletePage = useCallback(async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      await pagesAPI.deletePage(id);
      toast.success('Page deleted successfully');
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to delete page';
      setError(message);
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const publishPage = useCallback(async (id: string, publish: boolean) => {
    try {
      setLoading(true);
      setError(null);
      const page = await pagesAPI.publishPage(id, publish);
      toast.success(`Page ${publish ? 'published' : 'unpublished'} successfully`);
      return page;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to update page status';
      setError(message);
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const checkSlugAvailability = useCallback(async (slug: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await pagesAPI.checkSlugAvailability(slug);
      return result.available;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Failed to check slug';
      setError(message);
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    createPage,
    updatePage,
    deletePage,
    publishPage,
    checkSlugAvailability,
  };
}