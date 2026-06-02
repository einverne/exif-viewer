var viewSize = 'normal-view'
var viewPosition = 'bottom'
let options = null;




function checkMouse(event) {
    let x = event.pageX
    let y = event.pageY
    let overlayList = [...document.getElementsByClassName("exif-overlay-wrapper")];
    overlayList.forEach(overlay => {
        rect = overlay.getBoundingClientRect();
        let left = Math.floor(rect.left + window.scrollX)
        let right = Math.ceil(rect.right + window.scrollX)
        let top = Math.floor(rect.top + window.scrollY)
        let bottom = Math.ceil(rect.bottom + window.scrollY)

        if ((x >= left) && (x <= right) && (y >= top) && (y <= bottom)) {
        } else {
            document.body.removeChild(overlay)
        }
    })
}
function reduce(numerator, denominator) {
    var gcd = function gcd(a, b) {
        return b ? gcd(b, a % b) : a;
    };
    gcd = gcd(numerator, denominator);
    return [numerator / gcd, denominator / gcd];
}

function convertNumberToFraction(number) {
    if (number.denominator == 1) return number.numerator;
    else {
        const reducedFraction = reduce(number.numerator, number.denominator)
        if (reducedFraction[0] > 1) {
            return reducedFraction[0] / reducedFraction[1]

        }
        return `${reducedFraction[0]}/${reducedFraction[1]}`
    }
}
function convertNumberToDecimal(number) {
    return number.numerator / number.denominator;
}
function fixModelValue(value) {
    value = value.replace(/canon/gi, '');
    value = value.replace(/nikon/gi, '');
    return value
}



const getPlaceFromGeo = async (meta) => {
    if (!('GPSLatitude' in meta)) return;
    const decimalLat = meta.GPSLatitude[0] + (meta.GPSLatitude[1] / 60) + (meta.GPSLatitude[2] / (60 * 60));
    const decimalLng = meta.GPSLongitude[0] + (meta.GPSLongitude[1] / 60) + (meta.GPSLongitude[2] / (60 * 60));
    const lat = (meta.GPSLatitudeRef == 'S') ? -parseFloat(decimalLat) : parseFloat(decimalLat)
    const lng = (meta.GPSLongitudeRef == 'W') ? -parseFloat(decimalLng) : parseFloat(decimalLng)
    // console.log(lat, lng)
    const endpoint = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=AIzaSyBkuDd0C_cCuO0rxquNvsQarUavIqnw31w`
    // console.log(endpoint)

    try {
        const response = await fetch(endpoint)
        const jsonResponse = await response.json(); //extract JSON from the http response
        let addressComponent = [];
        jsonResponse.results.forEach(address => {
            let politicalAddress = address.address_components.filter(component => component.types.includes("political")).map(component => component['long_name'])
            if (politicalAddress.length > addressComponent.length) addressComponent = politicalAddress
        })
        if (addressComponent.length == 0) throw "No address";
        const exifLocationEl = document.getElementById('exif-location')
        if (exifLocationEl) {
            exifLocationEl.innerHTML = `<a href="http://www.google.com/maps/place/${lat},${lng}" target="_blank">📍 ${addressComponent.join(', ')}</a>`
        }

    } catch {
        const exifLocationEl = document.getElementById('exif-location')
        if (exifLocationEl) {
            exifLocationEl.innerHTML = `<a href="http://www.google.com/maps/place/${lat},${lng}"target="_blank">📍 Location</a>`
        }

    }




}


class ExifDOMGenerator {

    constructor(meta) {
        this.meta = meta;
    }

    getMaker() {
        if (!('Make' in this.meta) || this.meta.Make === undefined || !options.make) return ''
        return `<span class="exif-item">${this.meta.Make}</span>`
    }

    getModel() {
        if (!('Model' in this.meta) || this.meta.Model === undefined || !options.model) return ''
        return `<span class="exif-item">${fixModelValue(this.meta.Model)}</span>`
    }

    getExposureTime() {
        if (!('ExposureTime' in this.meta) || this.meta.ExposureTime === undefined || !options.shutterSpeed) return ''
        return `<span class="exif-item">${convertNumberToFraction(this.meta.ExposureTime)}s</span>`
    }

    getFocalLength() {
        if (!('FocalLength' in this.meta) || this.meta.FocalLength === undefined || !options.focalLength) return ''
        return `<span class="exif-item">${convertNumberToFraction(this.meta.FocalLength)}mm</span>`
    }

    getFNumber() {
        if (!('FNumber' in this.meta) || this.meta.FNumber === undefined || !options.aperture) return ''
        return `<span class="exif-item">f/${convertNumberToDecimal(this.meta.FNumber)}</span>`
    }

    getISO() {
        if (!('ISOSpeedRatings' in this.meta) || this.meta.ISOSpeedRatings === undefined || !options.iso) return ''
        return `<span class="exif-item">ISO${this.meta.ISOSpeedRatings}</span>`
    }

    getMode() {
        if (!('ExposureProgram' in this.meta) || this.meta.ExposureProgram === undefined || !options.mode) return ''
        let modeIcon = ''
        switch (this.meta.ExposureProgram) {
            case 'Not defined':
                modeIcon = ``
                break;
            case 'Manual':
                modeIcon = `<div class="exif-mode-text" title="${this.meta.ExposureProgram}">M</div>`
                break;
            case 'Normal program':
                modeIcon = `<div class="exif-mode-text" title="${this.meta.ExposureProgram}">N</div>`
                break;
            case 'Aperture priority':
                modeIcon = `<div class="exif-mode-text" title="${this.meta.ExposureProgram}">Av</div>`
                break;
            case 'Shutter priority':
                modeIcon = `<div class="exif-mode-text" title="${this.meta.ExposureProgram}">Tv</div>`
                break;
            case 'Creative program':
                modeIcon = `<div class="exif-mode-text" title="${this.meta.ExposureProgram}">CA</div>`
                break;
            case 'Action program':
                modeIcon = `<div class="exif-mode-text" title="${this.meta.ExposureProgram}"><img class="exif-icon" src="${chrome.extension.getURL('images/mode-action.svg')}" /></div>`
                break;
            case 'Portrait mode':
                modeIcon = `<div class="exif-mode-text" title="${this.meta.ExposureProgram}"><img class="exif-icon" src="${chrome.extension.getURL('images/mode-portrait.svg')}" /></div>`
                break;
            case 'Landscape mode':
                modeIcon = `<div class="exif-mode-text" title="${this.meta.ExposureProgram}"><img class="exif-icon" src="${chrome.extension.getURL('images/mode-landscape.svg')}" /></div>`
                break;
            default:
                modeIcon = ``
        }
        return `<span class="exif-item">
                ${modeIcon}
            </span>`
    }

    getDateTime() {
        if (!options.datetime) return ''

        if ('DateTimeOriginal' in this.meta) {
            return `<span class="exif-item">🕓 ${this.meta.DateTimeOriginal}</span>`
        } else if ('DateTime' in this.meta) {
            return `<span class="exif-item">🕓 ${this.meta.DateTime}</span>`
        } else {
            return ''
        }

    }

    getLocation() {
        if (!('GPSLatitude' in this.meta) || this.meta.GPSLatitude === undefined || !options.gps) return ''
        return `<span class="exif-item" id="exif-location"></span>`

    }

}

const addMouseEvent = () => {
    document.body.addEventListener("mouseover", function (evt) {
        if (evt.target && evt.target.matches("img")) {
            const image = evt.target
            if (image.width < options.minWidth) return
            if (image.height < options.minHeight) return
            checkMouse(event)
            let overlayList = [...document.getElementsByClassName("exif-overlay-wrapper")];
            if (overlayList.length == 0) {
                EXIF.getData(image, function () {
                    const meta = EXIF.getAllTags(this);
                    // console.log(meta)
                    const exifMeta = new ExifDOMGenerator(meta)
                    let overlay = document.createElement("div");
                    overlay.classList.add("exif-overlay-wrapper")
                    let rect = this.getBoundingClientRect();
                    overlay.style.top = rect.top + window.scrollY + 'px'
                    overlay.style.left = rect.left + window.scrollX + 'px'
                    overlay.style.height = rect.bottom - rect.top + 'px'
                    overlay.style.width = rect.right - rect.left + 'px'
                    getPlaceFromGeo(meta)
                    overlay.innerHTML =
                        `<div class="exif-content-container exif-${viewSize} exif-${viewPosition}">
                                <div class="exif-title"> 
                                    ${exifMeta.getMaker()} 
                                    ${exifMeta.getModel()}
                                </div>
                                <div class="exif-body"> 📷
                                    ${exifMeta.getFocalLength()}
                                    ${exifMeta.getExposureTime()}
                                    ${exifMeta.getFNumber()}
                                    ${exifMeta.getISO()}
                                    ${exifMeta.getMode()}
                                    ${exifMeta.getDateTime()}
                                    ${exifMeta.getLocation()}
                                </div> 
                            </div>`

                    const hasExifData = overlay.innerHTML.includes('exif-item')
                    if (!hasExifData) {
                        if (options.hideNoExif) return
                        overlay.innerHTML =
                            `<div class="exif-content-container exif-${viewSize} exif-${viewPosition} exif-no-info">
                                <div class="exif-body">
                                    <span class="exif-item">No EXIF data</span>
                                </div> 
                            </div>`
                    }
                    document.body.appendChild(overlay)
                });
            }
        }
    }, false);

    document.body.addEventListener("mousemove", function (event) {
        checkMouse(event)
    });


}


chrome.storage.sync.get({
    hideNoExif: true,
    compact: true,
    top: false,
    make: true,
    model: true,
    focalLength: true,
    shutterSpeed: true,
    aperture: true,
    iso: true,
    mode: false,
    datetime: true,
    gps: true,
    minWidth: 300,
    minHeight: 300,
    excludeURL: "facebook.com|twitter.com",
    enabled: true
}, function (items) {
    const excludeURLList = items.excludeURL.split('|')
    let isRestricted = false;
    excludeURLList.forEach(url => {
        if (window.location.href.includes(url)) isRestricted = true
    })

    options = items
    viewSize = items.compact ? 'compact-view' : 'normal-view'
    viewPosition = items.top ? 'top' : 'bottom'
    // console.log(!isRestricted && options.enabled)
    if (!isRestricted && options.enabled) {
        addMouseEvent();
    }
    else {
        // console.log("EXIF doesn't run on this site")
    }
});

