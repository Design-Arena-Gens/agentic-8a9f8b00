"use client";

import dynamic from 'next/dynamic';
import { useNotebookStore, Page } from '../store/notebookStore';
import { useCallback, useMemo } from 'react';
import { Calendar, Type } from 'lucide-react';

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import 'react-quill/dist/quill.snow.css';

export function Editor({ page }: { page: Page }) {
  const { updatePageTitle, updatePageContent } = useNotebookStore();

  const modules = useMemo(() => ({
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['blockquote', 'code-block'],
      ['link'],
      [{ align: [] }],
      ['clean'],
    ],
  }), []);

  const formats = useMemo(() => [
    'header', 'bold', 'italic', 'underline', 'strike', 'list', 'bullet', 'blockquote', 'code-block', 'link', 'align'
  ], []);

  const onChange = useCallback((value: string) => {
    updatePageContent(page.id, value);
  }, [page.id, updatePageContent]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <input
        value={page.title}
        onChange={e => updatePageTitle(page.id, e.target.value)}
        placeholder="Untitled"
        className="w-full text-3xl font-semibold bg-transparent outline-none placeholder-gray-400"
      />
      <div className="mt-4 border rounded bg-white dark:bg-gray-900 dark:border-gray-800">
        <ReactQuill value={page.content} onChange={onChange} modules={modules} formats={formats} theme="snow" />
      </div>
    </div>
  );
}
