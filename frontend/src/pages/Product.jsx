import { useState } from 'react';

export function Product() {
  const [inputText, setInputText] = useState('');
  const [hexOutput, setHexOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = async () => {
    if (!inputText.trim()) return;
    
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:3000/api/to-hex', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText })
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to convert text');
      }
      
      setHexOutput(data.hex);
    } catch (err) {
      setError(err.message || 'Unable to connect to the server. Please try again.');
      setHexOutput('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (hexOutput) {
      navigator.clipboard.writeText(hexOutput);
    }
  };

  const handleClear = () => {
    setInputText('');
    setHexOutput('');
    setError('');
  };

  return (
    <div className="flex-1 py-8 sm:py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white text-center mb-2">
          Hex Converter
        </h1>
        <p className="text-zinc-400 text-center mb-8">
          Convert your text to hexadecimal format
        </p>

        <div className="space-y-6">
          {/* Input Section */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 sm:p-6">
            <label htmlFor="input-text" className="block text-sm font-medium text-zinc-300 mb-2">
              Enter Text
            </label>
            <textarea
              id="input-text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type or paste your text here..."
              className="w-full h-32 px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <div className="flex justify-between items-center mt-4">
              <button
                onClick={handleClear}
                className="text-sm text-zinc-400 hover:text-white transition-colors"
              >
                Clear
              </button>
              <button
                onClick={handleConvert}
                disabled={!inputText.trim() || isLoading}
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? 'Converting...' : 'Convert to Hex'}
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 sm:p-6">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="hex-output" className="block text-sm font-medium text-zinc-300">
                Hex Output
              </label>
              {hexOutput && (
                <button
                  onClick={handleCopy}
                  className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Copy to Clipboard
                </button>
              )}
            </div>
            <div className="relative">
              <textarea
                id="hex-output"
                value={hexOutput}
                readOnly
                placeholder="Hex output will appear here..."
                className="w-full h-32 px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-700 text-zinc-300 placeholder-zinc-600 resize-none font-mono"
              />
            </div>
            {error && (
              <p className="mt-2 text-sm text-red-400">
                {error}
              </p>
            )}
            {hexOutput && !error && (
              <p className="mt-2 text-xs text-zinc-500">
                Converted {inputText.length} character{inputText.length !== 1 ? 's' : ''} to {hexOutput.length} hex characters
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
