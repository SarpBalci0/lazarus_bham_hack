import { useState, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { python } from '@codemirror/lang-python';
import { javascript } from '@codemirror/lang-javascript';
import { java } from '@codemirror/lang-java';
import { cpp } from '@codemirror/lang-cpp';
import { rust } from '@codemirror/lang-rust';
import { oneDark } from '@codemirror/theme-one-dark';

const ALL_LANGS = [
  { label: 'Python', value: 'python', ext: python() },
  { label: 'JavaScript', value: 'javascript', ext: javascript() },
  { label: 'TypeScript', value: 'typescript', ext: javascript({ typescript: true }) },
  { label: 'C#', value: 'csharp', ext: java() },
  { label: 'Java', value: 'java', ext: java() },
  { label: 'C++', value: 'cpp', ext: cpp() },
  { label: 'C', value: 'c', ext: cpp() },
  { label: 'Go', value: 'go', ext: java() },
  { label: 'Rust', value: 'rust', ext: rust() },
  { label: 'SQL', value: 'sql', ext: python() },
];

const DEFAULT_LANGS = ['python', 'javascript'];

export default function CodeEditor({ value, onChange, readOnly = false, title, planLanguage }) {
  const availableLangs = planLanguage
    ? ALL_LANGS.filter((l) => l.value === planLanguage)
    : ALL_LANGS.filter((l) => DEFAULT_LANGS.includes(l.value));

  if (availableLangs.length === 0) {
    availableLangs.push(ALL_LANGS[0]);
  }

  const [lang, setLang] = useState(availableLangs[0].value);

  useEffect(() => {
    if (planLanguage) {
      const match = ALL_LANGS.find((l) => l.value === planLanguage);
      if (match) setLang(planLanguage);
    }
  }, [planLanguage]);

  const selected = ALL_LANGS.find((l) => l.value === lang) || availableLangs[0];

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-700 bg-gray-900">
        <span className="text-gray-400 text-xs">{title || 'Language'}:</span>
        {availableLangs.map((l) => (
          <button
            key={l.value}
            onClick={() => setLang(l.value)}
            disabled={readOnly || availableLangs.length === 1}
            className={`text-xs px-3 py-1 rounded-md transition-colors ${
              lang === l.value
                ? 'bg-indigo-600 text-white'
                : 'text-gray-400 hover:text-white hover:bg-gray-700'
            } ${readOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-hidden">
        <CodeMirror
          value={value}
          height="100%"
          theme={oneDark}
          extensions={[selected.ext]}
          onChange={onChange}
          editable={!readOnly}
          style={{ height: '100%', fontSize: '13px' }}
        />
      </div>
    </div>
  );
}
