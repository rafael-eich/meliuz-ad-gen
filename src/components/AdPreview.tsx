import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import type { AdData } from '../lib/gemini';
import { Download, Loader2 } from 'lucide-react';
import { captureFrames, createGIF } from '../lib/gifExport';
import { updateHistoryItemGif } from '../lib/history';

import type { AdTemplate } from '../lib/gemini';

interface AdPreviewProps {
    data: AdData;
    image: string;
    historyId: string | null;
    template?: AdTemplate;
    onDataChange?: (data: AdData) => void;
}

export function AdPreview({ data, image, historyId, template = 'modern', onDataChange }: AdPreviewProps) {
    const previewRef = useRef<HTMLDivElement>(null);
    const [isExporting, setIsExporting] = useState(false);
    const [editableData, setEditableData] = useState(data);
    const [isEditing, setIsEditing] = useState(false);

    const handleDataChange = (field: keyof AdData, value: string) => {
        const newData = { ...editableData, [field]: value };
        setEditableData(newData);
        onDataChange?.(newData);
    };

    const handleExportGIF = async () => {
        if (!previewRef.current) return;

        setIsExporting(true);
        try {
            const frames = await captureFrames(previewRef.current, 3000, 10);
            const gifUrl = await createGIF(frames, 'meliuz-ad.gif');

            // Save GIF URL to history if we have a historyId
            if (historyId && gifUrl) {
                updateHistoryItemGif(historyId, gifUrl);
            }
        } catch (error) {
            console.error('Failed to export GIF:', error);
            alert('Erro ao exportar GIF. Tente novamente.');
        } finally {
            setIsExporting(false);
        }
    };

    const getTemplateContent = () => {
        switch (template) {
            case 'minimal':
                return renderMinimalTemplate();
            case 'neon':
                return renderNeonTemplate();
            case 'vintage':
                return renderVintageTemplate();
            default:
                return renderModernTemplate();
        }
    };

    const renderModernTemplate = () => (
        <>
            <motion.div
                className="absolute inset-0 opacity-80"
                style={{
                    background: `linear-gradient(135deg, ${editableData.primaryColor} 0%, ${editableData.secondaryColor} 100%)`
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ duration: 1 }}
            />
            <motion.div
                className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/10 blur-2xl"
                animate={{ y: [0, 20, 0], scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 5 }}
            />
            <div className="relative z-10 flex flex-col items-center text-center p-4 w-full max-w-2xl">
                <motion.img
                    src={image}
                    alt="Partner"
                    className="h-24 object-contain mb-4 drop-shadow-lg bg-white/90 p-3 rounded-xl"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", damping: 12, repeat: Infinity, repeatDelay: 5 }}
                />
                {isEditing ? (
                    <input
                        type="text"
                        value={editableData.slogan}
                        onChange={(e) => handleDataChange('slogan', e.target.value)}
                        className="text-3xl md:text-4xl font-black text-white mb-3 drop-shadow-md uppercase tracking-tight bg-transparent border-2 border-white/50 rounded px-2 text-center"
                    />
                ) : (
                    <motion.h2
                        className="text-3xl md:text-4xl font-black text-white mb-3 drop-shadow-md uppercase tracking-tight cursor-pointer hover:opacity-80"
                        onClick={() => setIsEditing(true)}
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5, repeat: Infinity, repeatDelay: 5 }}
                    >
                        {editableData.slogan}
                    </motion.h2>
                )}
                {isEditing ? (
                    <input
                        type="text"
                        value={editableData.discount}
                        onChange={(e) => handleDataChange('discount', e.target.value)}
                        className="bg-yellow-400 text-black font-black text-xl px-5 py-2 rounded-full shadow-lg mb-4 border-2 border-black/20"
                    />
                ) : (
                    <motion.div
                        className="bg-yellow-400 text-black font-black text-xl px-5 py-2 rounded-full transform -rotate-2 shadow-lg mb-4 cursor-pointer hover:scale-105"
                        onClick={() => setIsEditing(true)}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1, rotate: -2 }}
                        transition={{ delay: 0.8, type: "spring", repeat: Infinity, repeatDelay: 5 }}
                    >
                        {editableData.discount}
                    </motion.div>
                )}
                {isEditing ? (
                    <input
                        type="text"
                        value={editableData.cta}
                        onChange={(e) => handleDataChange('cta', e.target.value)}
                        onBlur={() => setIsEditing(false)}
                        className="bg-white text-gray-900 font-bold py-2 px-6 rounded-lg text-lg shadow-xl border-2 border-gray-200"
                        style={{ color: editableData.primaryColor }}
                    />
                ) : (
                    <motion.button
                        className="bg-white text-gray-900 font-bold py-2 px-6 rounded-lg text-lg shadow-xl hover:scale-105 transition-transform cursor-pointer"
                        style={{ color: editableData.primaryColor }}
                        onClick={() => setIsEditing(true)}
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 1, repeat: Infinity, repeatDelay: 5 }}
                    >
                        {editableData.cta}
                    </motion.button>
                )}
            </div>
            <motion.div
                className="absolute top-4 right-4 bg-black text-white px-4 py-1 font-bold text-sm tracking-widest uppercase border border-white/20"
                initial={{ x: 100 }}
                animate={{ x: 0 }}
                transition={{ repeat: Infinity, repeatDelay: 5 }}
            >
                Black Friday 2025
            </motion.div>
        </>
    );

    const renderMinimalTemplate = () => (
        <>
            <div className="absolute inset-0 bg-white" />
            <div className="relative z-10 flex flex-col items-center justify-center text-center p-4 sm:p-6 md:p-8 w-full h-full gap-3 sm:gap-4 px-4">
                <motion.img
                    src={image}
                    alt="Partner"
                    className="h-16 sm:h-20 md:h-24 object-contain max-w-[80%]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                />
                <motion.div
                    className="w-12 sm:w-16 h-1 bg-black"
                    initial={{ width: 0 }}
                    animate={{ width: 64 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                />
                {isEditing ? (
                    <input
                        type="text"
                        value={editableData.slogan}
                        onChange={(e) => handleDataChange('slogan', e.target.value)}
                        className="text-xl sm:text-2xl md:text-3xl font-light text-black border-b-2 border-black/20 bg-transparent text-center w-full max-w-full px-2"
                    />
                ) : (
                    <motion.h2
                        className="text-xl sm:text-2xl md:text-3xl font-light text-black tracking-wide cursor-pointer hover:opacity-70 break-words w-full px-2"
                        onClick={() => setIsEditing(true)}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7 }}
                    >
                        {editableData.slogan}
                    </motion.h2>
                )}
                {isEditing ? (
                    <input
                        type="text"
                        value={editableData.discount}
                        onChange={(e) => handleDataChange('discount', e.target.value)}
                        className="text-3xl sm:text-4xl md:text-5xl font-black border-2 border-black/20 bg-transparent text-center px-2 max-w-full"
                        style={{ color: editableData.primaryColor }}
                    />
                ) : (
                    <motion.div
                        className="text-3xl sm:text-4xl md:text-5xl font-black cursor-pointer hover:scale-105 transition-transform break-words px-2"
                        style={{ color: editableData.primaryColor }}
                        onClick={() => setIsEditing(true)}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.9, type: "spring" }}
                    >
                        {editableData.discount}
                    </motion.div>
                )}
                {isEditing ? (
                    <input
                        type="text"
                        value={editableData.cta}
                        onChange={(e) => handleDataChange('cta', e.target.value)}
                        onBlur={() => setIsEditing(false)}
                        className="text-black font-medium text-base sm:text-lg border-b-2 border-black bg-transparent text-center px-2 max-w-full"
                    />
                ) : (
                    <motion.button
                        className="text-black font-medium text-base sm:text-lg underline decoration-2 underline-offset-4 cursor-pointer hover:no-underline break-words"
                        onClick={() => setIsEditing(true)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.1 }}
                    >
                        {editableData.cta} →
                    </motion.button>
                )}
            </div>
        </>
    );

    const renderNeonTemplate = () => (
        <>
            <div className="absolute inset-0 bg-gray-900" />
            <motion.div
                className="absolute inset-0"
                style={{
                    background: `radial-gradient(circle at 30% 50%, ${editableData.primaryColor}40 0%, transparent 50%),
                                radial-gradient(circle at 70% 50%, ${editableData.secondaryColor}40 0%, transparent 50%)`
                }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ repeat: Infinity, duration: 3 }}
            />
            <div className="relative z-10 flex flex-col items-center text-center p-4 sm:p-6 md:p-8 w-full h-full gap-3 sm:gap-4 px-4">
                <motion.img
                    src={image}
                    alt="Partner"
                    className="h-16 sm:h-20 md:h-24 object-contain brightness-110 contrast-125 max-w-[80%]"
                    style={{ filter: `drop-shadow(0 0 20px ${editableData.primaryColor})` }}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                />
                {isEditing ? (
                    <input
                        type="text"
                        value={editableData.slogan}
                        onChange={(e) => handleDataChange('slogan', e.target.value)}
                        className="text-xl sm:text-2xl md:text-3xl font-black text-white uppercase tracking-wider bg-transparent border-2 border-cyan-400 rounded px-2 sm:px-4 text-center w-full max-w-full"
                        style={{ textShadow: `0 0 20px ${editableData.primaryColor}` }}
                    />
                ) : (
                    <motion.h2
                        className="text-xl sm:text-2xl md:text-3xl font-black text-white uppercase tracking-wider cursor-pointer hover:brightness-125 break-words w-full px-2"
                        style={{ textShadow: `0 0 20px ${editableData.primaryColor}, 0 0 40px ${editableData.primaryColor}` }}
                        onClick={() => setIsEditing(true)}
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                    >
                        {editableData.slogan}
                    </motion.h2>
                )}
                {isEditing ? (
                    <input
                        type="text"
                        value={editableData.discount}
                        onChange={(e) => handleDataChange('discount', e.target.value)}
                        className="text-2xl sm:text-3xl md:text-4xl font-black text-cyan-400 border-2 sm:border-4 border-cyan-400 bg-transparent px-3 sm:px-6 py-2 text-center rounded max-w-full"
                    />
                ) : (
                    <motion.div
                        className="text-2xl sm:text-3xl md:text-4xl font-black text-cyan-400 border-2 sm:border-4 border-cyan-400 px-3 sm:px-6 py-2 relative cursor-pointer hover:scale-105 transition-transform break-words max-w-full"
                        style={{
                            textShadow: `0 0 10px #22d3ee, 0 0 20px #22d3ee`,
                            boxShadow: `0 0 20px #22d3ee, inset 0 0 20px #22d3ee40`
                        }}
                        onClick={() => setIsEditing(true)}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.6, type: "spring" }}
                    >
                        {editableData.discount}
                    </motion.div>
                )}
                {isEditing ? (
                    <input
                        type="text"
                        value={editableData.cta}
                        onChange={(e) => handleDataChange('cta', e.target.value)}
                        onBlur={() => setIsEditing(false)}
                        className="bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-bold py-2 sm:py-3 px-4 sm:px-8 rounded-lg text-base sm:text-lg md:text-xl border-2 border-white max-w-full text-center"
                    />
                ) : (
                    <motion.button
                        className="bg-gradient-to-r from-cyan-400 to-pink-500 text-black font-bold py-2 sm:py-3 px-4 sm:px-8 rounded-lg text-base sm:text-lg md:text-xl shadow-2xl cursor-pointer hover:scale-105 transition-transform max-w-full break-words"
                        style={{ boxShadow: `0 0 30px ${editableData.primaryColor}` }}
                        onClick={() => setIsEditing(true)}
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.9 }}
                    >
                        {editableData.cta}
                    </motion.button>
                )}
            </div>
        </>
    );

    const renderVintageTemplate = () => (
        <>
            <div
                className="absolute inset-0"
                style={{
                    background: `linear-gradient(180deg, #f5e6d3 0%, #d4a574 100%)`,
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)`
                }}
            />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIj48cGF0aCBkPSJNMCAwaDQwdjQwSDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNhKSIgb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-30" />
            <div className="relative z-10 flex flex-col items-center justify-center text-center p-4 sm:p-6 md:p-8 w-full h-full gap-3 sm:gap-4 px-4">
                <motion.div
                    className="border-4 sm:border-6 md:border-8 border-double border-amber-900 p-4 sm:p-6 md:p-8 bg-white/80 backdrop-blur-sm max-w-full w-[90%]"
                    initial={{ scale: 0, rotate: -5 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 1, type: "spring" }}
                >
                    <motion.img
                        src={image}
                        alt="Partner"
                        className="h-12 sm:h-16 md:h-20 object-contain mb-2 sm:mb-3 md:mb-4 sepia-[0.2] max-w-full mx-auto"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    />
                    <div className="text-[0.6rem] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] text-amber-900 mb-1 sm:mb-2 font-serif">⚘ BLACK FRIDAY ⚘</div>
                    {isEditing ? (
                        <input
                            type="text"
                            value={editableData.slogan}
                            onChange={(e) => handleDataChange('slogan', e.target.value)}
                            className="text-base sm:text-xl md:text-2xl font-serif font-bold text-amber-900 mb-2 sm:mb-3 md:mb-4 bg-transparent border-b-2 border-amber-900/30 text-center w-full max-w-full px-1"
                        />
                    ) : (
                        <motion.h2
                            className="text-base sm:text-xl md:text-2xl font-serif font-bold text-amber-900 mb-2 sm:mb-3 md:mb-4 cursor-pointer hover:opacity-70 break-words"
                            onClick={() => setIsEditing(true)}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.7 }}
                        >
                            {editableData.slogan}
                        </motion.h2>
                    )}
                    {isEditing ? (
                        <input
                            type="text"
                            value={editableData.discount}
                            onChange={(e) => handleDataChange('discount', e.target.value)}
                            className="text-xl sm:text-2xl md:text-3xl font-black text-red-800 mb-2 sm:mb-3 md:mb-4 bg-transparent border-2 border-red-800/30 text-center px-2 max-w-full"
                        />
                    ) : (
                        <motion.div
                            className="text-xl sm:text-2xl md:text-3xl font-black text-red-800 mb-2 sm:mb-3 md:mb-4 cursor-pointer hover:scale-105 transition-transform break-words"
                            onClick={() => setIsEditing(true)}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.9, type: "spring" }}
                        >
                            ★ {editableData.discount} ★
                        </motion.div>
                    )}
                    {isEditing ? (
                        <input
                            type="text"
                            value={editableData.cta}
                            onChange={(e) => handleDataChange('cta', e.target.value)}
                            onBlur={() => setIsEditing(false)}
                            className="bg-amber-900 text-amber-50 font-serif font-bold py-1 sm:py-2 px-3 sm:px-6 border-2 border-amber-900 text-center text-xs sm:text-sm md:text-base max-w-full"
                        />
                    ) : (
                        <motion.button
                            className="bg-amber-900 text-amber-50 font-serif font-bold py-1 sm:py-2 px-3 sm:px-6 shadow-lg cursor-pointer hover:bg-amber-800 transition-colors text-xs sm:text-sm md:text-base break-words max-w-full"
                            onClick={() => setIsEditing(true)}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.1 }}
                        >
                            ⟡ {editableData.cta} ⟡
                        </motion.button>
                    )}
                </motion.div>
            </div>
        </>
    );

    return (
        <div className="mt-8 border-2 border-pink-200 rounded-xl overflow-hidden shadow-2xl bg-white">
            <div className="p-4 bg-gradient-to-r from-pink-50 to-pink-100 border-b border-pink-200 flex items-center justify-between">
                <span className="font-bold text-meliuz-pink">Preview do Anúncio</span>
                <button
                    onClick={handleExportGIF}
                    disabled={isExporting}
                    className="flex items-center gap-2 px-4 py-2 bg-meliuz-pink text-white rounded-lg font-medium hover:bg-pink-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md"
                >
                    {isExporting ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Exportando...
                        </>
                    ) : (
                        <>
                            <Download className="w-4 h-4" />
                            Baixar GIF
                        </>
                    )}
                </button>
            </div>

            <div ref={previewRef} className="aspect-video relative overflow-hidden flex items-center justify-center bg-gray-900">
                {getTemplateContent()}
            </div>
        </div>
    );
}
