import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Note {
  id: number;
  title: string;
  content: string;
  priority: string;
  category: string;
}

interface noteState {
  notes: Note[];
  editingNote: Note | null;
  nextId: number;
  title: string;
  content: string;
  priority: string;
  category: string;
  filterPriority: string;
  filterCategory: string;

  setTitle: (title: string) => void;
  setContent: (content: string) => void;
  setPriority: (priority: string) => void;
  setCategory: (category: string) => void;
  setEditingNote: (editingNote: Note | null) => void;
  setFilterPriority: (filterPriority: string) => void;
  setFilterCategory: (filterCategory: string) => void;

  handleAddNote: () => void;
  handleDelete: (id: number) => void;
  handleSaveEdit: () => void;
  handleStartEdit: (note: Note) => void;
}

export const useNoteStore = create(
  persist<noteState>(
    (set, get) => ({
      notes: [],
      editingNote: null,
      nextId: 1,
      title: "",
      content: "",
      priority: "",
      category: "default",
      filterPriority: "default",
      filterCategory: "default",

      setTitle: (title) => set({ title }),
      setContent: (content) => set({ content }),
      setPriority: (priority) => set({ priority }),
      setCategory: (category) => set({ category }),
      setEditingNote: (editingNote) => set({ editingNote }),
      setFilterPriority: (filterPriority) => set({ filterPriority }),
      setFilterCategory: (filterCategory) => set({ filterCategory }),

      // ✅ FIXED: no parameter, uses state directly
      handleAddNote: () =>
        set((state) => ({
          notes: [
            ...state.notes,
            {
              id: state.nextId,
              title: state.title,
              content: state.content,
              priority: state.priority,
              category: state.category,
            },
          ],
          nextId: state.nextId + 1,
          title: "",
          content: "",
          priority: "",
          category: "default",
        })),

      handleDelete: (id) =>
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        })),

      // ✅ FIXED: proper edit setup
      handleStartEdit: (note) =>
        set({
          editingNote: note,
          title: note.title,
          content: note.content,
          priority: note.priority,
          category: note.category,
        }),

      handleSaveEdit: () => {
        const { editingNote, title, content, priority, category, notes } = get();

        if (!editingNote) return;

        set({
          notes: notes.map((note) =>
            note.id === editingNote.id
              ? { ...note, title, content, priority, category }
              : note
          ),
          editingNote: null,
          title: "",
          content: "",
          priority: "",
          category: "default",
        });
      },
    }),
    { name: "note" }
  )
);