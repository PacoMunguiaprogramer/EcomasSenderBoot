function parseCSVFile(file: File): Promise<{ phone: string; name?: string }[]> {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => {
      const text = String(fr.result || "");
      const lines = text.split(/\r?\n/).filter(Boolean);
      const contacts = lines.map(l => {
        const [phone, name] = l.split(",");
        return { phone: phone.trim(), name: name?.trim() || "" };
      });
      resolve(contacts);
    };
    fr.onerror = reject;
    fr.readAsText(file, "utf-8");
  });
}

async function onStart() {
  const fileInput = document.getElementById("csv") as HTMLInputElement;
  if (!fileInput.files?.length) return alert("Sube un CSV");
  const contacts = await parseCSVFile(fileInput.files[0]);
  const delay = Number((document.getElementById("delay") as HTMLInputElement).value);
  const template = (document.getElementById("template") as HTMLTextAreaElement).value;
  chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    if (!tabs[0]?.id) return alert("Abre WhatsApp Web");
    chrome.tabs.sendMessage(tabs[0].id, { action: "startCampaign", payload: { contacts, delay, template } });
  });
}

function onStop() {
  chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
    if (!tabs[0]?.id) return;
    chrome.tabs.sendMessage(tabs[0].id, { action: "stopCampaign" });
  });
}

document.getElementById("startBtn")!.addEventListener("click", onStart);
document.getElementById("stopBtn")!.addEventListener("click", onStop);
