import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Button } from './Button';
import { Input } from './Field';

async function copyText(text) {
  if (!text) return false;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export function CopyField({ value, label, readOnly = true }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyText(value);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div>
      {label ? <p className="text-label" style={{ marginBottom: '0.5rem' }}>{label}</p> : null}
      <div className="ui-copy-field">
        <Input
          className="ui-copy-field__input"
          value={value || ''}
          readOnly={readOnly}
          onChange={() => {}}
        />
        <Button variant="outline" size="md" type="button" onClick={handleCopy}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
    </div>
  );
}

export default CopyField;
