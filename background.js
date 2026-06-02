chrome.runtime.onInstalled.addListener(function () {
  chrome.storage.sync.set({ color: '#3aa757' }, function () {
    console.log("Installed");

    (function (i, s, o, g, r, a, m) {
      i['GoogleAnalyticsObject'] = r; i[r] = i[r] || function () {
        (i[r].q = i[r].q || []).push(arguments)
      }, i[r].l = 1 * new Date(); a = s.createElement(o),
        m = s.getElementsByTagName(o)[0]; a.async = 1; a.src = g; m.parentNode.insertBefore(a, m)
    })(window, document, 'script', 'https://www.google-analytics.com/analytics.js', 'ga'); // Note: https protocol here

    ga('create', 'UA-73545772-6', 'auto'); // Enter your GA identifier
    ga('set', 'checkProtocolTask', function () { }); // Removes failing protocol check. @see: http://stackoverflow.com/a/22152353/1958200
    ga('require', 'displayfeatures');
    ga('send', 'pageview', '/options.html'); // Specify the virtual path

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
      const enabled = ('state' in result) ? result.state == "on" : true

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
        console.log(items)
        chrome.storage.sync.clear()
        chrome.storage.sync.set(items, function () {

        });
      });
    })

  });
  chrome.declarativeContent.onPageChanged.removeRules(undefined, function () {
    chrome.declarativeContent.onPageChanged.addRules([{
      conditions: [new chrome.declarativeContent.PageStateMatcher({
        pageUrl: { hostEquals: 'developer.chrome.com' },
      })
      ],
      actions: [new chrome.declarativeContent.ShowPageAction()]
    }]);
  });
});

chrome.browserAction.onClicked.addListener(function(tab) {
  chrome.storage.sync.get({
    enabled: true
  }, result => {
    const newState = !result.enabled
    chrome.storage.sync.set({
      enabled: newState
    }, function () {
      if(newState) {
        chrome.browserAction.setIcon({path: 'images/icon-16.png'});
      } else {
        chrome.browserAction.setIcon({path: 'images/icon-disabled-16.png'});
      }
      
    });
  })
});
