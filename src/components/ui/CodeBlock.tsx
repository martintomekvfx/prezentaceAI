import { useState } from 'react'

interface CodeBlockProps {
  code: string
  language?: string
}

export function CodeBlock({ code }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="border border-black bg-white text-black relative group">
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 font-mono text-xs border border-black px-2 py-1
          hover:bg-black hover:text-white transition-colors"
      >
        {copied ? 'ZKOPIROVÁNO' : 'KOPÍROVAT'}
      </button>
      <pre className="p-6 overflow-x-auto font-mono text-sm leading-relaxed whitespace-pre-wrap">
        {code}
      </pre>
    </div>
  )
}
