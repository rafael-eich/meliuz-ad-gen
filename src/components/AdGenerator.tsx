import React, { useState, useRef } from 'react';
import { Upload, Sparkles, Image as ImageIcon, Loader2, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { generateAdContent } from '../lib/gemini';
import type { AdData, AdTemplate } from '../lib/gemini';
import { AdPreview } from './AdPreview';
import { AdPreviewSkeleton } from './Skeleton';
import { HistorySidebar } from './HistorySidebar';
import { ToastContainer } from './Toast';
import { useToast } from '../hooks/useToast';
import { saveToHistory, type HistoryItem } from '../lib/history';

export function AdGenerator() {
    const [image, setImage] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [adData, setAdData] = useState<AdData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [currentHistoryId, setCurrentHistoryId] = useState<string | null>(null);
    const [historyRefreshTrigger, setHistoryRefreshTrigger] = useState(0);
    const [selectedTemplate, setSelectedTemplate] = useState<AdTemplate>('modern');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toasts, removeToast, success, error: showError } = useToast();

    const celebrateSuccess = () => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#EC4899', '#F97316', '#FBBF24']
        });
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
                setAdData(null); // Reset generated data on new image
                setError(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleGenerate = async () => {
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

        if (!apiKey) {
            setError('Chave de API não configurada. Verifique o arquivo .env');
            return;
        }

        if (!image) return;

        setIsGenerating(true);
        setError(null);
        setAdData(null);

        try {
            const data = await generateAdContent(apiKey, image);
            setAdData(data);

            // Save to history
            const historyItem = saveToHistory(image, data);
            setCurrentHistoryId(historyItem.id);
            setHistoryRefreshTrigger(prev => prev + 1);

            // Celebrate!
            celebrateSuccess();
            success('🎉 Anúncio gerado com sucesso!');
        } catch (err) {
            const errorMessage = 'Falha ao gerar o anúncio. Verifique se a chave API é válida.';
            setError(errorMessage);
            showError(errorMessage);
            console.error(err);
        } finally {
            setIsGenerating(false);
        }
    };

    const handleSelectHistoryItem = (item: HistoryItem) => {
        setImage(item.image);
        setAdData(item.adData);
        setCurrentHistoryId(item.id);
        setError(null);
    };

    return (
        <>
            <ToastContainer toasts={toasts} onRemove={removeToast} />
            <HistorySidebar onSelectItem={handleSelectHistoryItem} refreshTrigger={historyRefreshTrigger} />
            <div className="max-w-4xl mx-auto p-6">
                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-pink-100">
                <div className="p-8 bg-gradient-to-br from-meliuz-pink via-pink-600 to-pink-700 text-white text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-2">Crie seu Anúncio Black Friday</h2>
                        <p className="text-pink-100">Use a IA do Google Gemini para gerar campanhas incríveis</p>
                    </div>
                </div>

                <div className="p-8 space-y-8">
                    {/* Image Upload */}
                    <div
                        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${image ? 'border-meliuz-pink bg-pink-50' : 'border-gray-300 hover:border-meliuz-pink hover:bg-pink-50'
                            }`}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageUpload}
                        />

                        {image ? (
                            <div className="relative group">
                                <img
                                    src={image}
                                    alt="Preview"
                                    className="max-h-64 mx-auto rounded-lg shadow-md object-contain"
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                                    <span className="text-white font-medium flex items-center gap-2">
                                        <Upload className="w-5 h-5" /> Trocar imagem
                                    </span>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="w-16 h-16 bg-pink-100 text-meliuz-pink rounded-full flex items-center justify-center mx-auto">
                                    <ImageIcon className="w-8 h-8" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">Upload da imagem do parceiro</h3>
                                    <p className="text-gray-500">Arraste ou clique para selecionar (Logo ou Produto)</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Template Selector */}
                    {image && (
                        <div className="space-y-3">
                            <label className="block text-sm font-semibold text-gray-700">Escolha o estilo do anúncio:</label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {(['modern', 'minimal', 'neon', 'vintage'] as AdTemplate[]).map((template) => (
                                    <button
                                        key={template}
                                        onClick={() => setSelectedTemplate(template)}
                                        className={`p-4 rounded-lg border-2 transition-all font-medium ${
                                            selectedTemplate === template
                                                ? 'border-meliuz-pink bg-pink-50 text-meliuz-pink'
                                                : 'border-gray-200 hover:border-pink-300 text-gray-700'
                                        }`}
                                    >
                                        {template === 'modern' && '✨ Moderno'}
                                        {template === 'minimal' && '🎯 Minimalista'}
                                        {template === 'neon' && '⚡ Neon'}
                                        {template === 'vintage' && '📜 Vintage'}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-2">
                            <AlertCircle className="w-5 h-5" />
                            {error}
                        </div>
                    )}

                    {/* Generate Button */}
                    <button
                        onClick={handleGenerate}
                        disabled={!image || isGenerating}
                        className={`w-full py-4 rounded-xl font-bold text-lg text-white flex items-center justify-center gap-2 transition-all ${!image || isGenerating
                            ? 'bg-gray-300 cursor-not-allowed'
                            : 'bg-meliuz-orange hover:bg-orange-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                            }`}
                    >
                        {isGenerating ? (
                            <>
                                <Loader2 className="w-6 h-6 animate-spin" /> Gerando Mágica...
                            </>
                        ) : (
                            <>
                                <Sparkles className="w-6 h-6" /> Gerar Anúncio com IA
                            </>
                        )}
                    </button>

                    {/* Result Preview */}
                    {isGenerating && <AdPreviewSkeleton />}
                    {!isGenerating && adData && image && (
                        <AdPreview
                            data={adData}
                            image={image}
                            historyId={currentHistoryId}
                            template={selectedTemplate}
                            onDataChange={setAdData}
                        />
                    )}
                </div>
            </div>
        </div>
        </>
    );
}
