import { useRef, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';

const PREVIEW_LINES = 16;

export default function CodeBlock({ code, title = 'Source Code', language = 'cpp' }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const wrapperRef = useRef(null);

  const lines = code.split('\n');
  const isLong = lines.length > PREVIEW_LINES + 4;
  const visibleCode = isLong && !expanded ? lines.slice(0, PREVIEW_LINES).join('\n') : code;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked inside restricted iframe
    }
  };

  const handleToggle = () => {
    if (expanded) {
      setExpanded(false);
      requestAnimationFrame(() => {
        if (!wrapperRef.current) return;
        const rect = wrapperRef.current.getBoundingClientRect();
        const navbarHeight = document.querySelector('.top-navbar')?.offsetHeight ?? 0;
        const targetTop = window.scrollY + rect.bottom - navbarHeight - 24;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'auto' });
      });
    } else {
      setExpanded(true);
    }
  };

  return (
    <div ref={wrapperRef} className="code-wrapper">
      <div className="code-header">
        <span>{title} ({language}) · {lines.length} lines</span>
        <button type="button" className="copy-btn" onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <div className={`code-body ${isLong && !expanded ? 'collapsed' : ''}`}>
        <pre className="code-pre">
          <code>{visibleCode}</code>
        </pre>
        {isLong && !expanded && <div className="code-fade" />}
      </div>

      {isLong && (
        <div className="code-toggle-bar">
          <button
            type="button"
            className="code-toggle-btn"
            onClick={handleToggle}
          >
            {expanded ? (
              <>
                <ChevronUp size={15} /> Collapse Code
              </>
            ) : (
              <>
                <ChevronDown size={15} /> View Full Code ({lines.length} lines)
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
