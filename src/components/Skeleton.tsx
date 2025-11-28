import { motion } from 'framer-motion';

export function AdPreviewSkeleton() {
    return (
        <div className="mt-8 border-2 border-pink-200 rounded-xl overflow-hidden shadow-2xl bg-white">
            <div className="p-4 bg-gradient-to-r from-pink-50 to-pink-100 border-b border-pink-200">
                <div className="h-6 bg-pink-200 rounded w-40 animate-pulse" />
            </div>

            <div className="aspect-video relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                <div className="relative z-10 flex flex-col items-center text-center p-8 w-full max-w-2xl space-y-6">
                    {/* Logo skeleton */}
                    <motion.div
                        className="w-32 h-32 bg-white/50 rounded-xl"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                    />

                    {/* Slogan skeleton */}
                    <div className="space-y-2 w-full">
                        <motion.div
                            className="h-10 bg-white/60 rounded-lg mx-auto"
                            style={{ width: '70%' }}
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
                        />
                        <motion.div
                            className="h-10 bg-white/60 rounded-lg mx-auto"
                            style={{ width: '50%' }}
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ repeat: Infinity, duration: 1.5, delay: 0.3 }}
                        />
                    </div>

                    {/* Discount skeleton */}
                    <motion.div
                        className="h-12 w-48 bg-yellow-300/60 rounded-full"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}
                    />

                    {/* CTA skeleton */}
                    <motion.div
                        className="h-12 w-40 bg-white/70 rounded-lg"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}
                    />
                </div>

                {/* Floating sparkles */}
                <motion.div
                    className="absolute top-10 left-10 w-4 h-4 bg-white/30 rounded-full"
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.3, 1, 0.3],
                    }}
                    transition={{ repeat: Infinity, duration: 2 }}
                />
                <motion.div
                    className="absolute top-20 right-20 w-3 h-3 bg-white/30 rounded-full"
                    animate={{
                        y: [0, -15, 0],
                        opacity: [0.3, 1, 0.3],
                    }}
                    transition={{ repeat: Infinity, duration: 2.5, delay: 0.5 }}
                />
                <motion.div
                    className="absolute bottom-20 left-20 w-5 h-5 bg-white/30 rounded-full"
                    animate={{
                        y: [0, -25, 0],
                        opacity: [0.3, 1, 0.3],
                    }}
                    transition={{ repeat: Infinity, duration: 3, delay: 1 }}
                />

                {/* Loading text */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                    <motion.p
                        className="text-white font-medium text-lg"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                    >
                        ✨ A IA está criando seu anúncio...
                    </motion.p>
                </div>
            </div>
        </div>
    );
}

