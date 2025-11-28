import type { AdData } from './gemini';

export interface HistoryItem {
    id: string;
    timestamp: number;
    image: string;
    adData: AdData;
    gifUrl?: string;
    isFavorite?: boolean;
}

const HISTORY_KEY = 'meliuz-ad-history';
const MAX_HISTORY_ITEMS = 20;

export function saveToHistory(image: string, adData: AdData, gifUrl?: string): HistoryItem {
    const item: HistoryItem = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        image,
        adData,
        gifUrl,
    };

    const history = getHistory();
    const updatedHistory = [item, ...history].slice(0, MAX_HISTORY_ITEMS);

    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    } catch (error) {
        console.error('Failed to save to localStorage:', error);
    }

    return item;
}

export function getHistory(): HistoryItem[] {
    try {
        const stored = localStorage.getItem(HISTORY_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Failed to load history:', error);
        return [];
    }
}

export function deleteHistoryItem(id: string): void {
    const history = getHistory();
    const updatedHistory = history.filter(item => item.id !== id);

    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    } catch (error) {
        console.error('Failed to delete history item:', error);
    }
}

export function clearHistory(): void {
    try {
        localStorage.removeItem(HISTORY_KEY);
    } catch (error) {
        console.error('Failed to clear history:', error);
    }
}

export function updateHistoryItemGif(id: string, gifUrl: string): void {
    const history = getHistory();
    const updatedHistory = history.map(item =>
        item.id === id ? { ...item, gifUrl } : item
    );

    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    } catch (error) {
        console.error('Failed to update history item:', error);
    }
}

export function toggleFavorite(id: string): void {
    const history = getHistory();
    const updatedHistory = history.map(item =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
    );

    try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
    } catch (error) {
        console.error('Failed to toggle favorite:', error);
    }
}

