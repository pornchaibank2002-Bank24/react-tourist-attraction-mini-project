export async function copyTextToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {
    copyWithTemporaryTextarea(text);
  }
}

function copyWithTemporaryTextarea(text) {
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.left = "-9999px";
  document.body.appendChild(helper);
  helper.select();

  const didCopy = document.execCommand("copy");
  document.body.removeChild(helper);

  if (!didCopy) {
    throw new Error("ไม่สามารถคัดลอกลิงก์ได้");
  }
}
