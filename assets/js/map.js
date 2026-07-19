/*==========================================================
 Asbestos Facilities in Kenya
 Interactive Web GIS Dashboard
==========================================================*/

/*=========================================
MAP INITIALIZATION
=========================================*/

let map;

let baseLayers = {};

let countyLayer;

let facilityLayer;

let markerCluster;

let heatLayer;

/*=========================================
CREATE MAP
=========================================*/

function initializeMap() {

    map = L.map('map', {

        center: MAP_CONFIG.center,

        zoom: MAP_CONFIG.zoom,

        minZoom: MAP_CONFIG.minZoom,

        maxZoom: MAP_CONFIG.maxZoom,

        zoomControl: true

    });

    createBasemaps();

    addMapControls();

}

/*=========================================
BASEMAPS
=========================================*/

function createBasemaps() {

    baseLayers["OpenStreetMap"] = L.tileLayer(

        BASEMAPS.OpenStreetMap.url,

        BASEMAPS.OpenStreetMap.options

    );

    baseLayers["Google Streets"] = L.tileLayer(

        BASEMAPS["Google Streets"].url,

        BASEMAPS["Google Streets"].options

    );

    baseLayers["Google Satellite"] = L.tileLayer(

        BASEMAPS["Google Satellite"].url,

        BASEMAPS["Google Satellite"].options
       

    );

    baseLayers["Google Hybrid"] = L.tileLayer(


        BASEMAPS["Google Hybrid"].url,

        BASEMAPS["Google Hybrid"].options


    );

    baseLayers["Esri World Imagery"] = L.tileLayer(

        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",

        {

            attribution:"Esri"

        }

    );

    baseLayers["Carto Light"] = L.tileLayer(

        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",

        {

            attribution:"Carto"

        }

    );

    baseLayers["OpenTopoMap"] = L.tileLayer(

        "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",

        {

            attribution:"OpenTopoMap"

        }

    );

    baseLayers["OpenStreetMap"].addTo(map);

}


/*=========================================
MAP CONTROLS
=========================================*/

function addMapControls() {

    /* Scale Bar */

    L.control.scale({

        imperial: false,

        metric: true

    }).addTo(map);

    /* Layer Control */

    L.control.layers(

        baseLayers,

        {},

        {

            collapsed: false,

            position: "topright"

        }

    ).addTo(map);

}

/*=========================================
CHANGE BASEMAP
=========================================*/

function changeBasemap(name) {

    // Remove all current basemaps

    Object.values(baseLayers).forEach(layer => {

        if (map.hasLayer(layer)) {

            map.removeLayer(layer);

        }

    });

    // Add selected basemap

    if (baseLayers[name]) {

        baseLayers[name].addTo(map);

    }

}

/*=========================================
CONNECT DROPDOWN
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    const selector = document.getElementById("basemapSelect");

    if (selector) {

        selector.addEventListener("change", function () {

            changeBasemap(this.value);

        });

    }

    const viewSelector = document.getElementById("mapView");

    if (viewSelector) {

        viewSelector.addEventListener("change", function () {

            updateMapView(this.value);

        });

    }

});


/*=========================================
FIT TO KENYA
=========================================*/

function zoomKenya() {

    map.setView(

        MAP_CONFIG.center,

        MAP_CONFIG.zoom

    );

}

/*=========================================
HOME BUTTON
=========================================*/

const HomeControl = L.Control.extend({

    options: {

        position: "topleft"

    },

    onAdd: function () {

        const button = L.DomUtil.create(

            "button",

            "btn btn-light"

        );

        button.innerHTML =

            '<i class="fa-solid fa-house"></i>';

        button.title =

            "Zoom to Kenya";

        button.style.margin = "10px";

        button.style.padding = "8px";

        button.onclick = function () {

            zoomKenya();

        };

        return button;

    }

});

/*=========================================
ADD HOME BUTTON
=========================================*/

function addHomeButton() {

    map.addControl(

        new HomeControl()

    );

}


/*=========================================
MOUSE COORDINATES CONTROL
=========================================*/

const CoordinateControl = L.Control.extend({

    options: {

        position: "bottomleft"

    },

    onAdd: function () {

        this._div = L.DomUtil.create("div", "leaflet-control leaflet-bar");

        this._div.style.background = "white";

        this._div.style.padding = "6px 10px";

        this._div.style.fontSize = "12px";

        this._div.style.boxShadow = "0 2px 6px rgba(0,0,0,.2)";

        this._div.innerHTML = "Lat: 0.0000 | Lng: 0.0000";

        return this._div;

    },

    update: function (latlng) {

        this._div.innerHTML =

            `Lat: ${latlng.lat.toFixed(4)} | Lng: ${latlng.lng.toFixed(4)}`;

    }

});

let coordinateControl;

function addCoordinateControl() {

    coordinateControl = new CoordinateControl();

    map.addControl(coordinateControl);

    map.on("mousemove", function (e) {

        coordinateControl.update(e.latlng);

    });

}

/*=========================================
LOCATE ME BUTTON
=========================================*/

const LocateControl = L.Control.extend({

    options: {

        position: "topleft"

    },

    onAdd: function () {

        const button = L.DomUtil.create("button", "btn btn-light");

        button.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i>';

        button.title = "Locate Me";

        button.style.margin = "10px";

        button.style.padding = "8px";

        button.onclick = function () {

            map.locate({

                setView: true,

                maxZoom: 14

            });

        };

        return button;

    }

});

function addLocateButton() {

    map.addControl(new LocateControl());

}

/*=========================================
LOCATION FOUND
=========================================*/

function setupLocationEvents() {

    map.on("locationfound", function (e) {

        L.circleMarker(e.latlng, {

            radius: 8,

            color: "#0d6efd",

            fillColor: "#0d6efd",

            fillOpacity: 0.7

        }).addTo(map)

        .bindPopup("<b>You are here</b>")

        .openPopup();

    });

    map.on("locationerror", function () {

        alert("Unable to access your location.");

    });

}

/*=========================================
LEGEND CONTROL
=========================================*/

function addLegend() {

    const legend = L.control({ position: "bottomright" });

    legend.onAdd = function () {

        const div = L.DomUtil.create("div", "legend");

        div.innerHTML = `

            <h6>County Risk</h6>

           <div><i class="veryHigh"></i> Very High</div>

           <div><i class="high"></i> High</div>

           <div><i class="moderate"></i> Moderate</div>

           <div><i class="low"></i> Low</div>
        
        `;

        return div;

    };

    legend.addTo(map);

}

/*=========================================
MARKER CLUSTER
=========================================*/

function initializeMarkerCluster() {

    markerCluster = L.markerClusterGroup({

        showCoverageOnHover: false,

        spiderfyOnMaxZoom: true,

        disableClusteringAtZoom: 15

    });

    map.addLayer(markerCluster);

}

/*=========================================
MAP VIEW SWITCHER
(Facilities / County Risk / Heat Map dropdown)
=========================================*/

function updateMapView(view){

    if(!facilityLayer || !countyLayer) return;

    // Clear any existing heat layer first
    if(heatLayer && map.hasLayer(heatLayer)){
        map.removeLayer(heatLayer);
    }

    if(view === "risk"){

        // Choropleth: color counties by risk, hide individual points
        updateCountyRiskMap();

        if(map.hasLayer(markerCluster)){
            map.removeLayer(markerCluster);
        }

    } else if(view === "heatmap"){

        // Heat map: neutral county outlines, density surface of
        // whichever facilities are currently passing the filters
        countyLayer.setStyle(COUNTY_STYLE);

        if(map.hasLayer(markerCluster)){
            map.removeLayer(markerCluster);
        }

        const heatPoints = [];

        facilityLayer.eachLayer(function(layer){

            if(!markerCluster.hasLayer(layer)) return;

            const latlng = layer.getLatLng();

            heatPoints.push([latlng.lat, latlng.lng, 0.6]);

        });

        heatLayer = L.heatLayer(heatPoints, {
            radius: 20,
            blur: 15,
            maxZoom: 12
        });

        heatLayer.addTo(map);

    } else {

        // Default "facilities" view: neutral county outlines,
        // individual clustered facility markers
        countyLayer.setStyle(COUNTY_STYLE);

        if(!map.hasLayer(markerCluster)){
            map.addLayer(markerCluster);
        }

    }

}

/*=========================================
CLEAR MAP LAYERS
=========================================*/

function clearMapLayers() {

    if (countyLayer) {

        map.removeLayer(countyLayer);

    }

    if (facilityLayer) {

        map.removeLayer(facilityLayer);

    }

    if (markerCluster) {

        markerCluster.clearLayers();

    }

}

/*=========================================
MAP READY
(handled in app.js on DOMContentLoaded — see
initializeMapAndControls(); keeping this file
free of a second init avoids Leaflet's
"Map container is already initialized" error,
which previously aborted marker-cluster setup)
=========================================*/