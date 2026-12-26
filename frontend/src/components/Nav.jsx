import React from 'react'
import { useSelector } from 'react-redux'
import { MessageSquare, Menu, Code2 } from 'lucide-react'

function Nav({ setSidebarOpen, setArtifactOpen, theme, setTheme }) {
    const { selectedConversation } = useSelector(
        (state) => state.conversation
    )

    const { messages, artifacts } = useSelector(
        (state) => state.message
    )

    return (
        <div className="h-14 flex items-center gap-3 px-3 md:px-5 border-b border-white/[0.06] shrink-0">

            <button
                type="button"
                aria-label="Open sidebar"
                onClick={() => setSidebarOpen(true)}
                className="md:hidden flex items-center justify-center w-8 h-8 shrink-0 rounded-lg text-slate-400 hover:bg-white/[0.05] cursor-pointer"
            >
                <Menu size={20} />
            </button>

            <MessageSquare
                size={17}
                className="hidden sm:block text-indigo-400 shrink-0"
            />

            <span className="flex-1 min-w-0 truncate text-sm font-medium text-slate-200">
                {selectedConversation?.title || "NexusAI"}
            </span>

            {selectedConversation && (
                <span className="hidden sm:block text-xs text-slate-500 shrink-0">
                    {messages?.length || 0} messages
                </span>
            )}

            {artifacts?.length > 0 && (
                <button
                    type="button"
                    aria-label="Open artifact"
                    onClick={() => setArtifactOpen(true)}
                    className="xl:hidden flex items-center justify-center w-8 h-8 shrink-0 rounded-lg text-indigo-400 hover:bg-white/[0.05] cursor-pointer"
                >
                    <Code2 size={20} />
                </button>
            )}
            <button type="button" className="nexus-theme-toggle" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>{theme === 'dark' ? 'Light' : 'Dark'}</button>
        </div>
    )
}

export default Nav