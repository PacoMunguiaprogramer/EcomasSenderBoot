import { sleep, humanDelay } from "../shared/utils";
import { simulateTyping, simulateMouseClick } from "./human-utils";
import { getChatInput, getSearchInput, clickFirstChatResult } from "./dom-utils";
import type { CampaignPayload } from "../shared/types";

let running = false;

async function sendMessageHuman(text: string) {
  const input = getChatInput();
  if (!input) throw new Error("No se encontró el input de chat");
  await simulateTyping(input, text, 200);
  await sleep(humanDelay(200, 0.6));

  const sendBtn = document.querySelector("button[data-testid='send']") as HTMLElement | null;
  if (sendBtn) simulateMouseClick(sendBtn);
  else input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
}

async function processCampaign({ contacts, delay, template }: CampaignPayload) {
  for (const contact of contacts) {
    if (!running) break;
    try {
      const search = getSearchInput();
      if (search) {
        search.innerText = contact.phone;
        search.dispatchEvent(new InputEvent("input", { bubbles: true }));
        await sleep(800);
        clickFirstChatResult();
        await sleep(600);
      }
      const filled = template.replace(/\{\{(\w+)\}\}/g, (_, key) => (contact as any)[key] ?? "");
      await sendMessageHuman(filled);
    } catch (err) {
      console.error("Error con", contact.phone, err);
    }
    await sleep(humanDelay(delay, 0.4));
  }
  running = false;
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "startCampaign") {
    running = true;
    processCampaign(msg.payload);
  }
  if (msg.action === "stopCampaign") {
    running = false;
  }
});
