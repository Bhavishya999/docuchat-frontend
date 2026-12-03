import { useState, useRef, type ChangeEvent, type DragEvent } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { uploadDocument } from '../services/api';

export function useUpload() {
  const queryClient = useQueryClient();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null);

  async function handleFile(file: File) {
    setUploadError(null);
    setUploadSuccess(null);
    setIsUploading(true);
    try {
      const { documentName, chunks } = await uploadDocument(file);
      setUploadSuccess(`"${documentName}" — ${chunks} chunks indexed`);
      queryClient.invalidateQueries({ queryKey: ['documents'], exact: false });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  function onDrop(e: DragEvent<HTMLElement>) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function onChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }

  function openPicker() {
    inputRef.current?.click();
  }

  return {
    inputRef,
    isUploading,
    uploadError,
    uploadSuccess,
    onDrop,
    onChange,
    openPicker,
  };
}
