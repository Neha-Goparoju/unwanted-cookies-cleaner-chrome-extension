// Handle checkbox state changes
document.addEventListener("DOMContentLoaded", () => {
    const trackCookiesCheckbox = document.getElementById("trackCookies");
    const adCookiesCheckbox = document.getElementById("adCookies");
  
    // Load saved preferences
    chrome.storage.sync.get(["trackCookies", "adCookies"], (data) => {
      trackCookiesCheckbox.checked = data.trackCookies || false;
      adCookiesCheckbox.checked = data.adCookies || false;
    });
  
    // Save preferences when checkboxes are changed
    trackCookiesCheckbox.addEventListener("change", () => {
      chrome.storage.sync.set({ trackCookies: trackCookiesCheckbox.checked });
    });
  
    adCookiesCheckbox.addEventListener("change", () => {
      chrome.storage.sync.set({ adCookies: adCookiesCheckbox.checked });
    });
  });
  
  // Example: Sending a message to the background script
  document.getElementById("applySettings").addEventListener("click", () => {
    chrome.runtime.sendMessage({ type: "apply_settings" }, (response) => {
      console.log("Settings applied:", response);
    });
  });