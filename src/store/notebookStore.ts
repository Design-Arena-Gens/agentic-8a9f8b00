"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Page = {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
};

export type NotebookState = {
  pages: Page[];
  selectedPageId: string | null;
  addPage: () => void;
  deletePage: (id: string) => void;
  selectPage: (id: string) => void;
  renamePage: (id: string, title: string) => void;
  updatePageTitle: (id: string, title: string) => void;
  updatePageContent: (id: string, content: string) => void;
  ensureInitialPage: () => void;
};

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export const useNotebookStore = create<NotebookState>()(persist((set, get) => ({
  pages: [],
  selectedPageId: null,

  ensureInitialPage: () => {
    const { pages, addPage, selectedPageId } = get();
    if (pages.length === 0) {
      addPage();
      return;
    }
    if (!selectedPageId) {
      set({ selectedPageId: pages[0].id });
    }
  },

  addPage: () => set(state => {
    const now = Date.now();
    const newPage: Page = {
      id: generateId(),
      title: 'Untitled',
      content: '',
      createdAt: now,
      updatedAt: now,
    };
    return {
      pages: [newPage, ...state.pages],
      selectedPageId: newPage.id,
    };
  }),

  deletePage: (id: string) => set(state => {
    const pages = state.pages.filter(p => p.id !== id);
    const selectedPageId = state.selectedPageId === id ? (pages[0]?.id ?? null) : state.selectedPageId;
    return { pages, selectedPageId };
  }),

  selectPage: (id: string) => set({ selectedPageId: id }),

  renamePage: (id: string, title: string) => set(state => ({
    pages: state.pages.map(p => p.id === id ? { ...p, title, updatedAt: Date.now() } : p)
  })),

  updatePageTitle: (id: string, title: string) => set(state => ({
    pages: state.pages.map(p => p.id === id ? { ...p, title, updatedAt: Date.now() } : p)
  })),

  updatePageContent: (id: string, content: string) => set(state => ({
    pages: state.pages.map(p => p.id === id ? { ...p, content, updatedAt: Date.now() } : p)
  })),
}), {
  name: 'notion-clone-storage',
}));
