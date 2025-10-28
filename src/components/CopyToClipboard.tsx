"use client";

import { useState } from "react";

interface CopyToClipboardProps {
  text: string;
  label: string;
}

export default function CopyToClipboard({ text, label }: CopyToClipboardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
      <div className="flex-1 min-w-0 mr-3">
        <div className="text-sm text-gray-600">{label}</div>
        <div className="font-mono text-sm truncate">{text}</div>
      </div>
      <button
        onClick={handleCopy}
        className="flex-shrink-0 px-4 py-2 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}
