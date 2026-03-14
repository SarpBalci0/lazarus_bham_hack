import { useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';

const LANGS = [
  { label: 'Python', value: 'python', ext: python() },
  { label: 'JavaScript', value: 'javascript', ext: javascript() },
];

export default function CodeEditor({ value, onChange }) {
  const [lang, setLang] = useState('python');
  const selected = LANGS.find((l) => l.value === lang);

  return (
    <div className="flex flex-col h-full">
      {/* Language selector */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-700 bg-gray-900">
        <span className="text-gray-400 text-xs">Language:</span>
        {LANGS.map((l) => (
          <button
            key={l.value}
            onClick={() => setLang(l.value)}
            className={`text-xs px-3 py-1 rounded-md transition-colors ${
              lang === l.value
                ? 'bg-indigo-600 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-hidden">
        <CodeMirror
          value={value}
          height="100%"
          theme={oneDark}
          extensions={[selected.ext]}
          onChange={onChange}
          style={{ height: '100%', fontSize: '13px' }}
        />
      </div>
    </div>
  );
}
