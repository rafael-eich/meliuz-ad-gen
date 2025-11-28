import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { AdTemplate } from '../lib/gemini';

interface TemplateGalleryProps {
    onSelectTemplate: (template: AdTemplate) => void;
}

const templates = [
    {
        id: 'modern' as AdTemplate,
        name: 'Moderno',
        emoji: '✨',
        description: 'Gradientes vibrantes com animações dinâmicas',
        preview: 'linear-gradient(135deg, #EC4899 0%, #F97316 100%)',
    },
    {
        id: 'minimal' as AdTemplate,
        name: 'Minimalista',
        emoji: '🎯',
        description: 'Design limpo e elegante em preto e branco',
        preview: 'linear-gradient(180deg, #FFFFFF 0%, #F3F4F6 100%)',
    },
    {
        id: 'neon' as AdTemplate,
        name: 'Neon',
        emoji: '⚡',
        description: 'Estilo futurista com efeitos de brilho',
        preview: 'linear-gradient(135deg, #1F2937 0%, #111827 100%)',
    },
    {
        id: 'vintage' as AdTemplate,
        name: 'Vintage',
        emoji: '📜',
        description: 'Visual retrô com texturas decorativas',
        preview: 'linear-gradient(180deg, #F5E6D3 0%, #D4A574 100%)',
    },
];

export function TemplateGallery({ onSelectTemplate }: TemplateGalleryProps) {
    return (
        <div className="max-w-5xl mx-auto p-6">
            <div className="text-center mb-8">
                <div className="flex items-center justify-center gap-2 mb-3">
                    <Sparkles className="w-8 h-8 text-meliuz-pink" />
                    <h2 className="text-3xl font-black text-gray-900">Escolha seu Template</h2>
                </div>
                <p className="text-gray-600">Selecione o estilo perfeito para seu anúncio de Black Friday</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {templates.map((template, index) => (
                    <motion.button
                        key={template.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => onSelectTemplate(template.id)}
                        className="group relative overflow-hidden rounded-2xl border-2 border-gray-200 hover:border-meliuz-pink transition-all duration-300 text-left"
                    >
                        {/* Preview Background */}
                        <div
                            className="h-48 relative"
                            style={{ background: template.preview }}
                        >
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                    className="text-6xl"
                                    whileHover={{ scale: 1.2, rotate: 10 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                >
                                    {template.emoji}
                                </motion.div>
                            </div>
                        </div>

                        {/* Info */}
                        <div className="p-5 bg-white">
                            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-meliuz-pink transition-colors">
                                {template.emoji} {template.name}
                            </h3>
                            <p className="text-gray-600 text-sm">{template.description}</p>
                        </div>

                        {/* Hover Effect */}
                        <div className="absolute inset-0 border-4 border-meliuz-pink opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                    </motion.button>
                ))}
            </div>
        </div>
    );
}

