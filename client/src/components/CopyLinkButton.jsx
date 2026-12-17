import { useState } from "react";
import { copyTextToClipboard } from "../utils/copyTextToClipboard";

export default function CopyLinkButton({ url }) {
  const [isCopied, setIsCopied] = useState(false);

  async function handleCopyLink() {
    try {
      await copyTextToClipboard(url);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 1500);
    } catch {
      setIsCopied(false);
    }
  }

  const buttonClassName = isCopied
    ? "copy-link-button copy-link-button--copied"
    : "copy-link-button";

  return (
    <button
      className={buttonClassName}
      type="button"
      aria-label={isCopied ? "คัดลอกลิงก์แล้ว" : "คัดลอกลิงก์สถานที่ท่องเที่ยว"}
      title={isCopied ? "คัดลอกลิงก์แล้ว" : "คัดลอกลิงก์"}
      onClick={handleCopyLink}
    >
      <LinkIcon />
    </button>
  );
}

function LinkIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="18" />
      <path d="M20.5 27.5a6 6 0 0 0 8.5.2l2.2-2.2a6 6 0 0 0-8.5-8.5l-1.2 1.2" />
      <path d="M27.5 20.5a6 6 0 0 0-8.5-.2l-2.2 2.2a6 6 0 0 0 8.5 8.5l1.2-1.2" />
    </svg>
  );
}
