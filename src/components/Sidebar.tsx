"use client";

import { useNotebookStore } from '../store/notebookStore';
import { FolderPlus, FilePlus2, Moon, Sun, Trash2 } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useMemo, useState } from 'react';

export function Sidebar() {
  const { theme, toggle } = useTheme();
  const { pages, selectedPageId, addPage, deletePage, selectPage, renamePage } = useNotebookStore();
  const [filter, setFilter] = useState('');

  const filtered = useMemo(() => {
    const f = filter.trim().toLowerCase();
    if (!f) return pages;
    return pages.filter(p => p.title.toLowerCase().includes(f));
  }, [pages, filter]);

  return (
    <aside className="w-72 bg-sidebar text-gray-200 dark:bg-sidebar h-screen flex flex-col border-r border-gray-800">
      <div className="flex items-center gap-2 p-3 border-b border-gray-800">
        <button onClick={() => addPage()} className="px-2 py-1 text-sm bg-indigo-600 hover:bg-indigo-500 rounded inline-flex items-center gap-1">
          <FilePlus2 size={16}/> New Page
        </button>
        <button onClick={toggle} className="ml-auto p-2 rounded hover:bg-gray-800">
          {theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}        
        </button>
      </div>
      <div className="p-2">
        <input
          value={filter}
          onChange={e => setFilter(e.target.value)}
          placeholder="Search pages..."
          className="w-full px-3 py-2 rounded bg-gray-900 text-gray-200 placeholder-gray-500 outline-none border border-gray-700 focus:border-indigo-500"
        />
      </div>
      <div className="flex-1 overflow-y-auto">
        {filtered.length === 0 ? (
          <div className="p-4 text-gray-400">No pages. Create one.</div>
        ) : (
          <ul className="py-2">
            {filtered.map(p => (
              <li key={p.id} className={"group px-3 py-2 flex items-center gap-2 cursor-pointer hover:bg-gray-800 " + (p.id === selectedPageId ? 'bg-gray-800' : '')}>
                <button onClick={() => selectPage(p.id)} className="flex-1 text-left truncate">
                  {p.title || 'Untitled'}
                </button>
                <button onClick={() => {
                  const title = prompt('Rename page', p.title || 'Untitled');
                  if (title !== null) renamePage(p.id, title);
                }} className="opacity-0 group-hover:opacity-100 text-xs text-gray-400 hover:text-gray-200">Rename</button>
                <button onClick={() => deletePage(p.id)} className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-700 rounded"><Trash2 size={14}/></button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
