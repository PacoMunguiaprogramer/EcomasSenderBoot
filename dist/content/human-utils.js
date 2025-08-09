import { humanDelay, sleep, randomBetween } from "../shared/utils";
export async function simulateTyping(el, text, wpm = 180) {
    const charsPerMin = wpm * 5;
    const msPerCharBase = Math.max(20, Math.round(60000 / charsPerMin));
    el.focus();
    for (let i = 0; i < text.length; i++) {
        el.innerText += text[i];
        el.dispatchEvent(new InputEvent("input", { bubbles: true }));
        if (Math.random() < 0.03)
            await sleep(humanDelay(450, 0.6));
        await sleep(humanDelay(msPerCharBase, 0.6));
    }
}
export function simulateMouseClick(el) {
    const rect = el.getBoundingClientRect();
    const x = rect.left + rect.width / 2 + randomBetween(-3, 3);
    const y = rect.top + rect.height / 2 + randomBetween(-3, 3);
    const evOptions = { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y };
    el.dispatchEvent(new MouseEvent("mousemove", evOptions));
    el.dispatchEvent(new MouseEvent("mousedown", evOptions));
    el.dispatchEvent(new MouseEvent("mouseup", evOptions));
}
