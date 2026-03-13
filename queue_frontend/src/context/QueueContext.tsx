import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type QueueItem = {
  id: string;
  title: string;
  type: "link" | "reel" | "tweet" | "product" | "place" | "note";
  source?: string;
  savedAt: Date;
  preview?: string;
};

export type HistoryItem = QueueItem & {
  action: "done" | "skipped" | "let-go";
  actionAt: Date;
};

export type UserSettings = {
  accentColor: "blush" | "sage" | "butter" | "lavender";
  decisionPace: "gentle" | "decisive";
  notifications: boolean;
};

type QueueContextType = {
  isFirstTime: boolean;
  setIsFirstTime: (value: boolean) => void;
  queue: QueueItem[];
  addToQueue: (item: Omit<QueueItem, "id" | "savedAt">) => void;
  history: HistoryItem[];
  currentDecision: QueueItem | null;
  startDecisionFlow: (mode?: string) => void;
  makeDecision: (action: "done" | "skipped" | "let-go") => void;
  settings: UserSettings;
  updateSettings: (settings: Partial<UserSettings>) => void;
  selectedMode: string | null;
  setSelectedMode: (mode: string | null) => void;
};

const QueueContext = createContext<QueueContextType | undefined>(undefined);

// Sample data for demo purposes
const sampleQueueItems: QueueItem[] = [
  {
    id: "1",
    title: "That cozy coffee shop in Brooklyn",
    type: "place",
    source: "Instagram",
    savedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    preview: "A tiny spot with mismatched chairs and the best oat milk latte",
  },
  {
    id: "2",
    title: "How to make the perfect sourdough",
    type: "link",
    source: "YouTube",
    savedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    preview: "Step by step guide that actually makes sense",
  },
  {
    id: "3",
    title: "That ceramic mug I liked",
    type: "product",
    source: "Etsy",
    savedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    preview: "Handmade, speckled glaze, slightly imperfect",
  },
  {
    id: "4",
    title: "Thread about morning routines",
    type: "tweet",
    source: "Twitter",
    savedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    preview: "Simple habits that don't require waking up at 5am",
  },
  {
    id: "5",
    title: "Cute plant care reel",
    type: "reel",
    source: "TikTok",
    savedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    preview: "Why your pothos is sad and how to fix it",
  },
];

export function QueueProvider({ children }: { children: ReactNode }) {
  const [isFirstTime, setIsFirstTime] = useState(() => {
    const stored = localStorage.getItem("queue-first-time");
    return stored === null ? true : JSON.parse(stored);
  });
  
  const [queue, setQueue] = useState<QueueItem[]>(() => {
    const stored = localStorage.getItem("queue-items");
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((item: QueueItem) => ({
        ...item,
        savedAt: new Date(item.savedAt),
      }));
    }
    return sampleQueueItems;
  });
  
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const stored = localStorage.getItem("queue-history");
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((item: HistoryItem) => ({
        ...item,
        savedAt: new Date(item.savedAt),
        actionAt: new Date(item.actionAt),
      }));
    }
    return [];
  });
  
  const [currentDecision, setCurrentDecision] = useState<QueueItem | null>(null);
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  
  const [settings, setSettings] = useState<UserSettings>(() => {
    const stored = localStorage.getItem("queue-settings");
    return stored ? JSON.parse(stored) : {
      accentColor: "blush",
      decisionPace: "gentle",
      notifications: false,
    };
  });

  // Persist state
  useEffect(() => {
    localStorage.setItem("queue-first-time", JSON.stringify(isFirstTime));
  }, [isFirstTime]);
  
  useEffect(() => {
    localStorage.setItem("queue-items", JSON.stringify(queue));
  }, [queue]);
  
  useEffect(() => {
    localStorage.setItem("queue-history", JSON.stringify(history));
  }, [history]);
  
  useEffect(() => {
    localStorage.setItem("queue-settings", JSON.stringify(settings));
  }, [settings]);

  const addToQueue = (item: Omit<QueueItem, "id" | "savedAt">) => {
    const newItem: QueueItem = {
      ...item,
      id: crypto.randomUUID(),
      savedAt: new Date(),
    };
    setQueue((prev) => [newItem, ...prev]);
  };

  const startDecisionFlow = (mode?: string) => {
    if (queue.length > 0) {
      // Pick a random item for variety
      const randomIndex = Math.floor(Math.random() * queue.length);
      setCurrentDecision(queue[randomIndex]);
    }
  };

  const makeDecision = (action: "done" | "skipped" | "let-go") => {
    if (!currentDecision) return;
    
    // Add to history
    const historyItem: HistoryItem = {
      ...currentDecision,
      action,
      actionAt: new Date(),
    };
    setHistory((prev) => [historyItem, ...prev]);
    
    // Remove from queue if done or let-go
    if (action === "done" || action === "let-go") {
      setQueue((prev) => prev.filter((item) => item.id !== currentDecision.id));
    }
    
    // Get next item
    const remainingQueue = queue.filter((item) => item.id !== currentDecision.id);
    if (remainingQueue.length > 0 && action !== "done") {
      const randomIndex = Math.floor(Math.random() * remainingQueue.length);
      setCurrentDecision(remainingQueue[randomIndex]);
    } else {
      setCurrentDecision(null);
    }
  };

  const updateSettings = (newSettings: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  return (
    <QueueContext.Provider
      value={{
        isFirstTime,
        setIsFirstTime,
        queue,
        addToQueue,
        history,
        currentDecision,
        startDecisionFlow,
        makeDecision,
        settings,
        updateSettings,
        selectedMode,
        setSelectedMode,
      }}
    >
      {children}
    </QueueContext.Provider>
  );
}

export function useQueue() {
  const context = useContext(QueueContext);
  if (context === undefined) {
    throw new Error("useQueue must be used within a QueueProvider");
  }
  return context;
}
