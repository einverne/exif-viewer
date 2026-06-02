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

    chrome.storage.sync.set(optionsValue, function () {
        var status = document.getElementById('save-btn');
        status.innerHTML = '&check; Option saved.';
        setTimeout(function () {
            status.innerHTML = 'Save';
        }, 1000);
    });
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

document.getElementById("save-btn").addEventListener("click", save);
document.getElementById("add-exclude-url").addEventListener("click", addNewExcludeUrl);
restore();
