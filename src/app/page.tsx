"use client";

import { Sidebar } from '../components/Sidebar';
import { Editor } from '../components/Editor';
import { useNotebookStore } from '../store/notebookStore';
import { useEffect } from 'react';

export default function HomePage() {
  const { selectedPageId, pages, selectPage, ensureInitialPage } = useNotebookStore();

  useEffect(() => {
    ensureInitialPage();
  }, [ensureInitialPage]);

  const current = pages.find(p => p.id === selectedPageId) ?? null;

  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {current ? (
          <Editor page={current} />
        ) : (
          <div className="h-full grid place-items-center text-gray-500">
            Select or create a page
          </div>
        )}
      </main>
    </div>
  );
}
