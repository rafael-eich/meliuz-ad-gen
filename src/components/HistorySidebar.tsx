import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { History, Trash2, Clock, X, Star } from 'lucide-react';
import { getHistory, deleteHistoryItem, clearHistory, toggleFavorite, type HistoryItem } from '../lib/history';

interface HistorySidebarProps {
    onSelectItem: (item: HistoryItem) => void;
    refreshTrigger?: number;
}

export function HistorySidebar({ onSelectItem, refreshTrigger }: HistorySidebarProps) {
    const [history, setHistory] = useState<HistoryItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [filter, setFilter] = useState<'all' | 'favorites'>('all');

    const filteredHistory = filter === 'favorites'
        ? history.filter(item => item.isFavorite)
        : history;

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setHistory(getHistory());
    }, [refreshTrigger]);

    const handleDelete = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        deleteHistoryItem(id);
        setHistory(getHistory());
    };

    const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        toggleFavorite(id);
        setHistory(getHistory());
    };

    const handleClearAll = () => {
        if (window.confirm('Tem certeza que deseja limpar todo o histórico?')) {
            clearHistory();
            setHistory(getHistory());
        }
    };

    const formatDate = (timestamp: number) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);

        if (diffMins < 1) return 'Agora mesmo';
        if (diffMins < 60) return `${diffMins}m atrás`;

        const diffHours = Math.floor(diffMins / 60);
        if (diffHours < 24) return `${diffHours}h atrás`;

        const diffDays = Math.floor(diffHours / 24);
        if (diffDays < 7) return `${diffDays}d atrás`;

        return date.toLocaleDateString('pt-BR');
    };

    return (
        <>
            {/* Toggle Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-20 right-4 z-[60] bg-meliuz-pink text-white p-3 rounded-full shadow-lg hover:bg-pink-700 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                <History className="w-6 h-6" />
                {history.length > 0 && (
                    <span className="absolute -top-1 -right-1 bg-meliuz-orange text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {history.length}
                    </span>
                )}
            </motion.button>

            {/* Sidebar */}
            <motion.div
                initial={{ x: '100%' }}
                animate={{ x: isOpen ? 0 : '100%' }}
                transition={{ type: 'spring', damping: 20 }}
                className="fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-[60] overflow-hidden flex flex-col"
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-meliuz-pink to-pink-700 text-white p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <History className="w-5 h-5" />
                        <h3 className="font-bold text-lg">Histórico de Anúncios</h3>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="hover:bg-white/20 p-1 rounded transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Filters */}
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-colors ${
                            filter === 'all'
                                ? 'bg-meliuz-pink text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                        Todos ({history.length})
                    </button>
                    <button
                        onClick={() => setFilter('favorites')}
                        className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-1 ${
                            filter === 'favorites'
                                ? 'bg-meliuz-pink text-white'
                                : 'bg-white text-gray-700 hover:bg-gray-100'
                        }`}
                    >
                        <Star className="w-4 h-4" />
                        Favoritos ({history.filter(item => item.isFavorite).length})
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {filteredHistory.length === 0 ? (
                        <div className="text-center py-12 text-gray-400">
                            <History className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p className="text-sm">
                                {filter === 'favorites' ? 'Nenhum favorito ainda' : 'Nenhum anúncio gerado ainda'}
                            </p>
                        </div>
                    ) : (
                        filteredHistory.map((item) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="border border-gray-200 rounded-lg p-3 hover:border-meliuz-pink hover:shadow-md transition-all cursor-pointer group"
                                onClick={() => {
                                    onSelectItem(item);
                                    setIsOpen(false);
                                }}
                            >
                                <div className="flex gap-3">
                                    <img
                                        src={item.image}
                                        alt="Preview"
                                        className="w-16 h-16 object-contain rounded bg-gray-50"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-sm text-gray-900 truncate">
                                            {item.adData.slogan}
                                        </h4>
                                        <p className="text-xs text-meliuz-orange font-medium">
                                            {item.adData.discount}
                                        </p>
                                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                                            <Clock className="w-3 h-3" />
                                            {formatDate(item.timestamp)}
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <button
                                            onClick={(e) => handleToggleFavorite(item.id, e)}
                                            className={`transition-all p-1 ${
                                                item.isFavorite 
                                                    ? 'text-yellow-500 hover:text-yellow-600' 
                                                    : 'opacity-0 group-hover:opacity-100 text-gray-400 hover:text-yellow-500'
                                            }`}
                                        >
                                            <Star className={`w-4 h-4 ${item.isFavorite ? 'fill-current' : ''}`} />
                                        </button>
                                        <button
                                            onClick={(e) => handleDelete(item.id, e)}
                                            className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-700 p-1"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {history.length > 0 && (
                    <div className="border-t border-gray-200 p-4">
                        <button
                            onClick={handleClearAll}
                            className="w-full py-2 px-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors font-medium text-sm flex items-center justify-center gap-2"
                        >
                            <Trash2 className="w-4 h-4" />
                            Limpar Todo Histórico
                        </button>
                    </div>
                )}
            </motion.div>

            {/* Overlay */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 bg-black/50 z-30"
                />
            )}
        </>
    );
}

