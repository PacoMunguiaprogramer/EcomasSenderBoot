export function getChatInput(): HTMLElement | null {
  return document.querySelector("div[contenteditable='true'][data-tab]") as HTMLElement | null;
}

export function getSearchInput(): HTMLElement | null {
  return document.querySelector("div[contenteditable='true'][data-tab='3']") as HTMLElement | null;
}

export function clickFirstChatResult() {
  const first = document.querySelector("div[role='option']") as HTMLElement | null;
  if (first) first.click();
}
