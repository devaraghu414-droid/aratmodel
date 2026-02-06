'use client';

import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Chatbot } from './chatbot';

export function ChatbotWidget() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 z-40 ${isOpen
                        ? 'bg-slate-700 hover:bg-slate-800 scale-95'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 animate-pulse-slow'
                    }`}
                aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
            >
                {isOpen ? (
                    <X className="h-6 w-6 text-white" />
                ) : (
                    <MessageCircle className="h-6 w-6 text-white" />
                )}

                {/* Notification Badge (optional - can be enabled later) */}
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold animate-bounce">
                        !
                    </span>
                )}
            </button>

            {/* Chatbot Interface */}
            <Chatbot isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}
