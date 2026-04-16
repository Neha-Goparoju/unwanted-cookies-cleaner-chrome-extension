chrome.tabs.onRemoved.addListener(async (tabId, removeInfo) => {
    const cookies = await chrome.cookies.getAll({});
  
    cookies.forEach(cookie => {
      if (!isNecessaryCookie(cookie)) {
        chrome.cookies.remove({
          url: `http${cookie.secure ? 's' : ''}://${cookie.domain}${cookie.path}`,
          name: cookie.name
        });
      }
    });
  
    // Show a notification
    chrome.notifications.create({
      type: "basic",
      iconUrl: "icon.png",
      title: "Cookie Cleaner",
      message: "Unwanted cookies have been cleared!"
    });
  });
  
  // Function to determine if a cookie is necessary
  function isNecessaryCookie(cookie) {
    const whitelist = ["example.com", "trustedsite.com"]; // Update with your necessary domains
    return whitelist.some(domain => cookie.domain.includes(domain));
  }
  