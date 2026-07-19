/*==========================================================
 Asbestos Facilities in Kenya
 Popup Manager
==========================================================*/

/*=========================================
CREATE FACILITY POPUP
=========================================*/

function createFacilityPopup(feature, layer) {

    const p = feature.properties || {};

    const facility =
        p["Name of the Institution"] ||
        p.Facility ||
        p.FACILITY ||
        p.Name ||
        p.NAME ||
        "Unknown Facility";

    const county =
        p.County ||
        p.COUNTY ||
        "Unknown";

    const subCounty =
        p["Sub county"] ||
        p.SubCounty ||
        p.SUB_COUNTY ||
        p.Sub_County ||
        "Unknown";

    const geomCoords =
        (feature.geometry && feature.geometry.coordinates) || null;

    const latitude =
        (geomCoords && typeof geomCoords[1] === "number")
            ? geomCoords[1].toFixed(6)
            : "N/A";

    const longitude =
        (geomCoords && typeof geomCoords[0] === "number")
            ? geomCoords[0].toFixed(6)
            : "N/A";

    const html = `

        <div class="popup-content">

            <div class="popup-title">

                <i class="fa-solid fa-building"></i>

                ${facility}

            </div>

            <table class="popup-table">

                <tr>

                    <td><strong>County</strong></td>

                    <td>${county}</td>

                </tr>

                <tr>

                    <td><strong>Sub County</strong></td>

                    <td>${subCounty}</td>

                </tr>

                <tr>

                    <td><strong>Latitude</strong></td>

                    <td>${latitude}</td>

                </tr>

                <tr>

                    <td><strong>Longitude</strong></td>

                    <td>${longitude}</td>

                </tr>

            </table>

            <hr>

            ${
                (geomCoords && typeof geomCoords[1] === "number" && typeof geomCoords[0] === "number")
                ? `<button
                class="btn btn-success btn-sm"
                onclick="zoomToFeature(${latitude}, ${longitude})">

                <i class="fa-solid fa-location-crosshairs"></i>

                Zoom to Facility

            </button>`
                : ""
            }

        </div>

    `;

    layer.bindPopup(html);

}

/*=========================================
ZOOM TO FACILITY
=========================================*/

function zoomToFeature(lat, lon) {

    map.setView([lat, lon], 17);

}