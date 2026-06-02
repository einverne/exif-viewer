





const getExcludeURLFromBox = () => {
    const excludeURLel = [...document.querySelectorAll(".exclude-url-container .exclude-url-item .url")]
    return excludeURLel.map(el => el.textContent).join("|")
}

const buildExcludeURLFromString = (excludeURL) => {
    if (excludeURL == '') return
    excludeURL = excludeURL.split("|")
    excludeURL.forEach(eachURL => addExcludeUrlToBox(eachURL))
}

const addExcludeUrlToBox = (excludeValue) => {
    let newExcludeURL = document.createElement("div");
    newExcludeURL.classList.add("exclude-url-item")
    newExcludeURL.innerHTML = `<span class="url">${excludeValue}</span>
    <div class="close-btn">&times;</div>`
    document.getElementById("exclude-url").appendChild(newExcludeURL)
    const delBtn = [...document.getElementsByClassName("close-btn")]
    delBtn.forEach(eachBtn => {
        eachBtn.addEventListener("click", () => {
            eachBtn.closest(".exclude-url-item").remove()
        });
    })
}

const addNewExcludeUrl = () => {
    const excludeValue = document.getElementById("exclude-url-input").value
    document.getElementById("exclude-url-input").value = ''
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = excludeValue;
    let text = tempDiv.textContent || tempDiv.innerText || "";
    if(text == '') return
    addExcludeUrlToBox(text.trim())
}

const save = () => {
    const excludeURL = getExcludeURLFromBox()
    
    const optionsValue = {
        hideNoExif: document.getElementById('hide-no-exif').checked,
        compact: document.getElementById('compact').checked,
        top: document.getElementById('top').checked,
        make: document.getElementById('make').checked,
        model: document.getElementById('model').checked,
        focalLength: document.getElementById('focal-length').checked,
        shutterSpeed: document.getElementById('shutter-speed').checked,
        aperture: document.getElementById('aperture').checked,
        iso: document.getElementById('iso').checked,
        mode: document.getElementById('mode').checked,
        datetime: document.getElementById('datetime').checked,
        gps: document.getElementById('gps').checked,
        minWidth: document.getElementById('min-width').value,
        minHeight: document.getElementById('max-height').value,
        excludeURL: excludeURL
    }
    sendGA(optionsValue)
    console.log(optionsValue)

    chrome.storage.sync.set(optionsValue, function () {
        var status = document.getElementById('save-btn');
        status.innerHTML = '&check; Option saved.';
        setTimeout(function () {
            status.innerHTML = 'Save';
        }, 1000);
    });
}

const sendGA = (options) => {
    for (key in options) {
        const valueList = options[key].toString().split("|")
        valueList.forEach(value => {
            ga('send', {
                hitType: 'event',
                eventCategory: key,
                eventAction: value
            });
        })

    }

}

restore = async () => {
    chrome.storage.sync.get(null, result => {
        const hideNoExif = ('viewValueList' in result)  ? result.viewValueList.includes("hide-noexif") : true
        const compact = ('viewValueList' in result)  ? result.viewValueList.includes("compact") : true
        const make = ('modelValueList' in result)  ? result.modelValueList.includes("Make") : true
        const model = ('modelValueList' in result)  ? result.modelValueList.includes("Model") : true
        const place = ('locationValueList' in result)  ? result.locationValueList.includes("Place") : true
        const folcalLength = ('cameraValueList' in result)  ? result.cameraValueList.includes("FocalLength") : true
        const aperture = ('cameraValueList' in result)  ? result.cameraValueList.includes("FNumber") : true
        const shutterSpeed = ('cameraValueList' in result)  ? result.cameraValueList.includes("ShutterSpeed") : true
        const iso = ('cameraValueList' in result)  ? result.cameraValueList.includes("ISO") : true
        const datetime = ('dateValueList' in result)  ? result.dateValueList.includes("DateTime") : true
        const excludeSite = ('excludeSite' in result) ? result.excludeSite.join("|") : "facebook.com|twitter.com" 
        const minWidth = ('minWidth' in result)  ? result.minWidth : 300;
        const minHeight = ('minHeight' in result)  ? result.minHeight : 300;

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
            mode: false,
            datetime: datetime,
            gps: place,
            minWidth: minWidth,
            minHeight: minHeight,
            excludeURL: excludeSite
        }, function (items) {
            console.log(items)
            document.getElementById('hide-no-exif').checked = items.hideNoExif
            document.getElementById('compact').checked = items.compact
            document.getElementById('top').checked = items.top
            document.getElementById('make').checked = items.make
            document.getElementById('model').checked = items.model
            document.getElementById('focal-length').checked = items.focalLength
            document.getElementById('shutter-speed').checked = items.shutterSpeed
            document.getElementById('aperture').checked = items.aperture
            document.getElementById('iso').checked = items.iso
            document.getElementById('mode').checked = items.mode
            document.getElementById('datetime').checked = items.datetime
            document.getElementById('gps').checked = items.gps
            document.getElementById('min-width').value = items.minWidth
            document.getElementById('max-height').value = items.minHeight
            buildExcludeURLFromString(items.excludeURL)
        });
    })
    
}

const sendDonateGA = () => {
    ga('send', {
        hitType: 'event',
        eventCategory: "Donate"
    });
}

document.getElementById("save-btn").addEventListener("click", save);
document.getElementById("add-exclude-url").addEventListener("click", addNewExcludeUrl);
document.getElementById("donate-form").addEventListener("click", sendDonateGA);
restore();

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
