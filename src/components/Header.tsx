import { Sparkles } from 'lucide-react';

export function Header() {
    return (
        <header className="bg-gradient-to-r from-meliuz-pink to-pink-700 text-white py-6 px-4 md:px-8 sticky top-0 z-50 shadow-lg">
            <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
                <Sparkles className="w-8 h-8" />
                <h1 className="text-3xl font-black tracking-tight">
                    Meliuz Ad Generator
                </h1>
            </div>
        </header>
    );
}
