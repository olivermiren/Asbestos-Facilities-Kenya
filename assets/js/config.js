/*==========================================================
 Asbestos Facilities in Kenya
 Interactive Web GIS Dashboard
 Version 1.0.0
==========================================================*/

/*=========================================
APPLICATION
=========================================*/

const APP = {

    name: "Asbestos Facilities in Kenya",

    version: "1.0.0",

    author: "Oliver Miren"

};

/*=========================================
MAP SETTINGS
=========================================*/

const MAP_CONFIG = {

    center: [-0.0236, 37.9062],   // Kenya

    zoom: 6,

    minZoom: 5,

    maxZoom: 18

};

/*=========================================
DATA FILES
=========================================*/

const DATA = {

    facilities: "assets/data/asbestos.geojson",

    counties: "assets/data/counties.geojson"

};

/*=========================================
BASEMAPS
=========================================*/

const BASEMAPS = {

    OpenStreetMap: {

        url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",

        options: {

            attribution: "&copy; OpenStreetMap Contributors"

        }

    },

   "Google Satellite": {

    url: "https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",

    options: {

        subdomains: ['mt0','mt1','mt2','mt3'],

        maxZoom:20

    }

},

"Google Hybrid": {

    url: "https://{s}.google.com/vt/lyrs=y&x={x}&y={y}&z={z}",

    options: {

        subdomains:['mt0','mt1','mt2','mt3'],

        maxZoom:20

    }

},
"Google Streets": {

    url: "https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}",

    options: {

        subdomains:['mt0','mt1','mt2','mt3'],

        maxZoom:20

    }

},

"Esri World Imagery": {

    url:"https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",

    options:{}

},

"Carto Light":{

    url:"https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",

    options:{}

},

"OpenTopoMap": {

    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",

    options: {

        maxZoom: 17

    }

}

};

/*=========================================
RISK CLASSES
=========================================*/

const RISK = {

    low: {

        color: "#28a745",

        label: "Low"

    },

    moderate: {

        color: "#ffc107",

        label: "Moderate"

    },

    high: {

        color: "#fd7e14",

        label: "High"

    },

    veryHigh: {

        color: "#dc3545",

        label: "Very High"

    }

};

/*=========================================
COUNTY RISK THRESHOLDS
=========================================*/

const THRESHOLD = {

    low: 5,

    moderate: 15,

    high: 30,

    veryHigh: 50

};

/*=========================================
CHART COLORS
=========================================*/

const COLORS = [

    "#146C43",

    "#198754",

    "#0D6EFD",

    "#FFC107",

    "#DC3545",

    "#6F42C1",

    "#20C997",

    "#FD7E14",

    "#6610F2",

    "#198754"

];

/*=========================================
DEFAULT MARKER STYLE
=========================================*/

const MARKER = {

    radius: 7,

    fillColor: "#146C43",

    color: "#ffffff",

    weight: 1,

    opacity: 1,

    fillOpacity: 0.9

};

/*=========================================
COUNTY STYLE
=========================================*/

const COUNTY_STYLE = {

    color: "#555",

    weight: 1,

    fillOpacity: 0.25

};

/*=========================================
LEGEND COLORS
=========================================*/

const LEGEND = {

    veryHigh: "#dc3545",

    high: "#fd7e14",

    moderate: "#ffc107",

    low: "#198754"

};

/*=========================================
ICONS
=========================================*/

const ICONS = {

    hospital: "fa-hospital",

    school: "fa-school",

    industry: "fa-industry",

    warehouse: "fa-warehouse",

    office: "fa-building"

};

console.log(`${APP.name} v${APP.version} loaded successfully.`);