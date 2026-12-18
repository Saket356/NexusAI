import React, { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Sparkles } from 'lucide-react'

const statuses = {
    auto: ['Analyzing your request', 'Selecting agent', 'Preparing response'],

    chat: ['Thinking', 'Processing information', 'Preparing response'],

    coding: ['Analyzing requirements', 'Preparing solution', 'Working on your code'],

    pdf: ['Planning document', 'Organizing content', 'Preparing PDF'],

    ppt: ['Planning slides', 'Organizing content', 'Preparing presentation'],

    vision: ['Understanding prompt', 'Generating image', 'Preparing visual output'],

    search: ['Searching the web', 'Processing information', 'Preparing response'],

    pdfRag: ['Processing document', 'Retrieving relevant context', 'Analyzing content', 'Preparing answer'],

    imageAnalyzer: ['Analyzing image', 'Processing visual information', 'Understanding context', 'Preparing answer']
}

const ThinkingIndicator = ({ agent = 'auto' }) => {
    const [index, setIndex] = useState(0)
    const messages = statuses[agent] || statuses.auto

    useEffect(() => {
        setIndex(0)

        const interval = setInterval(() => {
            setIndex(prev => (prev + 1) % messages.length)
        }, 2500)

        return () => clearInterval(interval)
    }, [messages])

    return (
        <div role="status" className="flex items-center gap-3 py-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
                <Sparkles
                    size={19}
                    className="text-indigo-400 animate-pulse"
                />
            </div>

            <div className="flex items-center gap-2 min-w-0">
                <motion.span
                    key={`${agent}-${index}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-sm text-slate-400"
                >
                    {messages[index] || messages[0]}
                </motion.span>

                <div className="flex items-center gap-1 shrink-0">
                    {[0, 1, 2].map(i => (
                        <motion.span
                            key={i}
                            animate={{
                                y: [0, -4, 0],
                                opacity: [0.4, 1, 0.4]
                            }}
                            transition={{
                                duration: 0.9,
                                repeat: Infinity,
                                delay: i * 0.15
                            }}
                            className="w-1 h-1 rounded-full bg-indigo-400"
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ThinkingIndicator