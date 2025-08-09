export function getChatInput() {
    return document.querySelector("div[contenteditable='true'][data-tab]");
}
export function getSearchInput() {
    return document.querySelector("div[contenteditable='true'][data-tab='3']");
}
export function clickFirstChatResult() {
    const first = document.querySelector("div[role='option']");
    if (first)
        first.click();
}
