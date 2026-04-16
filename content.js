// Adds a banner to the webpage to inform users about cookie management
const banner = document.createElement('div');
banner.textContent = "Cookie Cleaner is active: Unnecessary cookies will be blocked.";
banner.style.cssText = `
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background-color: #4CAF50;
  color: white;
  text-align: center;
  padding: 10px;
  font-size: 14px;
  z-index: 9999;
`;
document.body.appendChild(banner);

// Example: Sending a message to the background script
chrome.runtime.sendMessage({ type: "content_script_active" }, (response) => {
  console.log("Background script response:", response);
});

// Listen for messages from the background script (if needed)
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "update_banner") {
    banner.textContent = message.data;
    sendResponse({ status: "updated" });
  }
});