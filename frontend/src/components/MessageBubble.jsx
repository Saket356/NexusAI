import React, { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { X, Copy, Check } from 'lucide-react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

const MessageBubble = ({ role, content, images = [] }) => {
  const isUser = role === 'user'
  const isArtifact = !isUser && /^#.*(?:PDF Generated|PPT Generated|Image Generated Successfully)/i.test(String(content ?? '').trimStart())
  const [lightBox, setLightBox] = useState(null)
  const [copyStatus, setCopyStatus] = useState('')
  const copyMessage = async () => { try { await navigator.clipboard.writeText(String(content ?? '')); setCopyStatus('Copied'); } catch { setCopyStatus('Copy failed'); } setTimeout(() => setCopyStatus(''), 2000); }

  // only assistant messages show images; accept strings or { url } objects
  const imageList = !isUser && Array.isArray(images)
    ? images.map((img) => (typeof img === 'string' ? img : img?.url)).filter(Boolean)
    : []

  // close the lightbox with the Escape key
  useEffect(() => {
    if (!lightBox) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightBox(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightBox])

  return (
    <div className={`flex w-full min-w-0 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
      style={isArtifact ? { width: 'min(95%, 320px)', height: 320, overflowY: 'auto' } : undefined}
        className={`max-w-[95%] md:max-w-[85%] xl:max-w-[80%] min-w-0 px-3 sm:px-4 py-2.5 rounded-2xl text-[13.5px] leading-relaxed break-words overflow-hidden        ${isUser
            ? 'bg-[#EDE9F7] text-[#292536] rounded-tr-sm whitespace-pre-wrap'
          : isArtifact ? 'bg-white/[0.04] border border-white/[0.07] text-slate-200 shadow-sm' : 'bg-transparent border-0 text-slate-200'
          }`}
      >
        {isUser ? (
          content
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              h1: (props) => <h1 className="text-lg font-semibold text-slate-100 mt-3 mb-2" {...props} />,
              h2: (props) => <h2 className="text-base font-semibold text-slate-100 mt-3 mb-2" {...props} />,
              h3: (props) => <h3 className="text-sm font-semibold text-slate-100 mt-2 mb-1" {...props} />,
              p: (props) => <p className="mb-2 last:mb-0" {...props} />,
              ul: (props) => <ul className="list-disc pl-5 mb-2 space-y-1" {...props} />,
              ol: (props) => <ol className="list-decimal pl-5 mb-2 space-y-1" {...props} />,
              a: (props) => <a className="text-indigo-400 underline break-all" target="_blank" rel="noreferrer" {...props} />,
              img: ({ src, alt }) => (
                <img
                  src={src}
                  alt={alt || ''}
                  loading="lazy"
                  onClick={() => setLightBox(src)}
                  onError={(e) => e.currentTarget.remove()}
                  style={isArtifact ? { maxHeight: 180 } : undefined}
                  className="my-2 max-w-full max-h-[420px] object-contain rounded-xl border border-white/10 cursor-zoom-in hover:opacity-90 transition"
                />
              ),
              code: ({ className, children, ...props }) =>
                className ? (
                  <code className={`${className} text-[12.5px]`} {...props}>{children}</code>
                ) : (
                  <code className="px-1.5 py-0.5 rounded bg-white/[0.08] text-indigo-300 text-[12.5px]" {...props}>{children}</code>
                ),
              pre: ({ children }) => <SyntaxHighlighter language={children?.props?.className?.replace('language-', '') || 'text'} style={oneDark} customStyle={{ margin: '0.5rem 0', borderRadius: '0.75rem', fontSize: '0.8rem', maxWidth: '100%' }}>{String(children?.props?.children ?? '').replace(/\n$/, '')}</SyntaxHighlighter>,
                            table: (props) => (
                <div className="my-2 max-w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse" {...props} />
                </div>
              ),
              th: (props) => <th className="px-3 py-2 border-b border-white/[0.1] font-semibold text-slate-100" {...props} />,
              td: (props) => <td className="px-3 py-2 border-b border-white/[0.05]" {...props} />,
            }}
          >
            {content}
          </ReactMarkdown>
        )}

        {imageList.length > 0 && (
          <div className="flex flex-wrap gap-3 mt-4">
            {imageList.map((src, i) => (
              <img
                key={`${src}-${i}`}
                src={src}
                alt=""
                loading="lazy"
                referrerPolicy="no-referrer"
                onClick={() => setLightBox(src)}
                onError={(e) => e.currentTarget.remove()}
                className="w-32 h-24 sm:w-40 sm:h-28 max-w-full rounded-xl object-cover border border-white/10 cursor-zoom-in hover:opacity-90 transition"    />
            ))}
          </div>
        )}
     <button
  type="button"
  onClick={copyMessage}
  aria-label="Copy message"
  title={copyStatus || 'Copy message'}
  className={`mt-3 inline-flex items-center gap-1.5 rounded-lg p-1.5 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
    isUser
      ? 'text-[#777184] hover:bg-black/5 hover:text-[#292536]'
      : 'text-slate-500 hover:bg-slate-500/10 hover:text-indigo-500'
  }`}
>
  {copyStatus === 'Copied' ? <Check size={16} /> : <Copy size={16} />}
  {copyStatus && <span role="status">{copyStatus}</span>}
</button>  </div>

      {lightBox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightBox(null)}
        >
          <button
            type="button"
            aria-label="Close image"
            onClick={() => setLightBox(null)}
            className="absolute top-5 right-5 flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
          >
            <X size={18} />
          </button>

          <img
            src={lightBox}
            alt=""
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-full rounded-xl object-contain"
          />
        </div>
      )}
    </div>
  )
}

export default MessageBubble