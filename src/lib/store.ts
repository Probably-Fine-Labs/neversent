"use client";

import { useCallback, useEffect, useReducer, useState } from "react";
import { defaultProject } from "./defaults";
import type { Project } from "./types";

/* ---------- saving (IndexedDB, because uploaded photos outgrow localStorage) ---------- */

const DB = "neversent";
const STORE = "drafts";
const KEY = "current";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function run<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const request = action(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(request.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

/** Fills in anything an older saved draft is missing. */
function hydrate(saved: unknown): Project | null {
  if (!saved || typeof saved !== "object") return null;
  const draft = saved as Partial<Project>;
  if (draft.version !== 1 || !Array.isArray(draft.messages) || !draft.chat?.members?.length) return null;
  const base = defaultProject;
  return {
    ...base,
    ...draft,
    // Older drafts may name an emoji set we no longer include.
    messages: draft.messages.map((m) =>
      m.type === "system" && m.text.startsWith("Messages and calls are end-to-end encrypted")
        ? { ...m, type: "encryption" as const }
        : m,
    ),
    emoji: draft.emoji === "noto" || draft.emoji === "system" ? draft.emoji : "auto",
    status: { ...base.status, ...draft.status },
    chat: { ...base.chat, ...draft.chat },
    me: { ...base.me, ...draft.me },
    composer: { ...base.composer, ...draft.composer },
    wallpaper: { ...base.wallpaper, ...draft.wallpaper },
    colors: { ...base.colors, ...draft.colors },
    timing: { ...base.timing, ...draft.timing },
    web: { ...base.web, ...draft.web },
  };
}

/* ---------- editing with undo ---------- */

interface History {
  past: Project[];
  present: Project;
  future: Project[];
  editedAt: number;
}

type Action =
  | { type: "load"; project: Project }
  | { type: "edit"; change: (project: Project) => Project; at: number; silent: boolean }
  | { type: "undo" }
  | { type: "redo" };

const LIMIT = 100;
/** Quick successive edits, like typing a word, undo together. */
const MERGE_MS = 600;

function reducer(state: History, action: Action): History {
  switch (action.type) {
    case "load":
      return { past: [], present: action.project, future: [], editedAt: 0 };
    case "edit": {
      const present = action.change(state.present);
      if (present === state.present) return state;
      if (action.silent) return { ...state, present };
      // Adding, removing or moving a message is always its own undo step.
      const before = state.present.messages;
      const restructured =
        before.length !== present.messages.length || before.some((m, i) => m.id !== present.messages[i].id);
      const merge = !restructured && action.at - state.editedAt < MERGE_MS && state.past.length > 0;
      return {
        past: merge ? state.past : [...state.past, state.present].slice(-LIMIT),
        present,
        future: [],
        editedAt: restructured ? 0 : action.at,
      };
    }
    case "undo": {
      const previous = state.past.at(-1);
      if (!previous) return state;
      return {
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future],
        editedAt: 0,
      };
    }
    case "redo": {
      const [next, ...future] = state.future;
      if (!next) return state;
      return { past: [...state.past, state.present], present: next, future, editedAt: 0 };
    }
  }
}

export type Edit = (change: (project: Project) => Project, options?: { silent?: boolean }) => void;

export function useProject() {
  const [state, dispatch] = useReducer(reducer, {
    past: [],
    present: defaultProject,
    future: [],
    editedAt: 0,
  });
  const [ready, setReady] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    let active = true;
    run("readonly", (store) => store.get(KEY))
      .then((saved) => {
        const project = hydrate(saved);
        if (active && project) dispatch({ type: "load", project });
      })
      .catch(() => {
        if (active) setSaveFailed(true);
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => {
      run("readwrite", (store) => store.put(state.present, KEY)).then(
        () => setSaveFailed(false),
        () => setSaveFailed(true),
      );
    }, 400);
    return () => clearTimeout(timer);
  }, [state.present, ready]);

  const edit = useCallback<Edit>(
    (change, options) => dispatch({ type: "edit", change, at: Date.now(), silent: options?.silent ?? false }),
    [],
  );
  const undo = useCallback(() => dispatch({ type: "undo" }), []);
  const redo = useCallback(() => dispatch({ type: "redo" }), []);

  return {
    project: state.present,
    edit,
    undo,
    redo,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    ready,
    saveFailed,
  };
}
