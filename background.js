chrome.runtime.onInstalled.addListener(function () {
  // Migrate settings from old storage format to new flat format
  chrome.storage.sync.get(null, result => {
    const hideNoExif = ('viewValueList' in result) ? result.viewValueList.includes("hide-noexif") : true;
    const compact = ('viewValueList' in result) ? result.viewValueList.includes("compact") : true;
    const make = ('modelValueList' in result) ? result.modelValueList.includes("Make") : true;
    const model = ('modelValueList' in result) ? result.modelValueList.includes("Model") : true;
    const place = ('locationValueList' in result) ? result.locationValueList.includes("Place") : true;
    const folcalLength = ('cameraValueList' in result) ? result.cameraValueList.includes("FocalLength") : true;
    const aperture = ('cameraValueList' in result) ? result.cameraValueList.includes("FNumber") : true;
    const shutterSpeed = ('cameraValueList' in result) ? result.cameraValueList.includes("ShutterSpeed") : true;
    const iso = ('cameraValueList' in result) ? result.cameraValueList.includes("ISO") : true;
    const datetime = ('dateValueList' in result) ? result.dateValueList.includes("DateTime") : true;
    const excludeSite = ('excludeSite' in result) ? result.excludeSite.join("|") : "facebook.com|twitter.com";
    const minWidth = ('minWidth' in result) ? result.minWidth : 300;
    const minHeight = ('minHeight' in result) ? result.minHeight : 300;
    const enabled = ('state' in result) ? result.state == "on" : true;

    chrome.storage.sync.get({
      hideNoExif: hideNoExif,
      compact: compact,
      top: false,
      make: make,
      model: model,
      focalLength: folcalLength,
      shutterSpeed: shutterSpeed,
      aperture: aperture,
      iso: iso,
      datetime: datetime,
      gps: place,
      minWidth: minWidth,
      minHeight: minHeight,
      excludeURL: excludeSite,
      enabled: enabled
    }, function (items) {
      chrome.storage.sync.clear();
      chrome.storage.sync.set(items);
    });
  });

  // declarativeContent rule is required for action to show on all pages
  chrome.declarativeContent.onPageChanged.removeRules(undefined, function () {
    chrome.declarativeContent.onPageChanged.addRules([{
      conditions: [new chrome.declarativeContent.PageStateMatcher({
        pageUrl: { schemes: ['http', 'https'] },
      })],
      actions: [new chrome.declarativeContent.ShowAction()]
    }]);
  });
});

chrome.action.onClicked.addListener(function (tab) {
  chrome.storage.sync.get({
    enabled: true
  }, result => {
    const newState = !result.enabled;
    chrome.storage.sync.set({ enabled: newState }, function () {
      if (newState) {
        chrome.action.setIcon({ path: 'images/icon-16.png' });
      } else {
        chrome.action.setIcon({ path: 'images/icon-disabled-16.png' });
      }
    });
  });
});
