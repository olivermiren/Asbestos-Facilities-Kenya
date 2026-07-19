/*==========================================================
 Asbestos Facilities in Kenya
 Risk Analysis Module
==========================================================*/

let countyStatistics = {};

/*=========================================
COUNTY NAME NORMALIZATION
(the facilities dataset has inconsistent
capitalization/spelling for a handful of
counties vs. the official boundary names -
this maps every known variant to the
canonical name used in counties.geojson so
risk classification and map coloring line
up correctly for all 47 counties)
=========================================*/

const COUNTY_NAME_MAP = {
    "muranga": "Murang'a",
    "taita taveta": "Taita Taveta",
    "tana river": "Tana River",
    "tharaka nithi": "Tharaka-Nithi",
    "tharaka-nithi": "Tharaka-Nithi",
    "uasin gishu": "Uasin Gishu",
    "west pokot": "West Pokot",
    "elgeyo marakwet": "Elgeyo-Marakwet",
    "elgeyo-marakwet": "Elgeyo-Marakwet",
    "trans nzoia": "Trans Nzoia",
    "trans-nzoia": "Trans Nzoia",
    "homa bay": "Homa Bay"
};

function normalizeCountyName(name){

    if(!name) return "Unknown";

    const trimmed = String(name).trim();

    const key = trimmed.toLowerCase();

    if(COUNTY_NAME_MAP[key]){
        return COUNTY_NAME_MAP[key];
    }

    // Title-case fallback for anything not in the map
    // (splits on spaces AND hyphens so e.g. "elgeyo-marakwet"
    // becomes "Elgeyo-Marakwet", not "Elgeyo-marakwet")
    return trimmed.toLowerCase().replace(/(^|[\s-])([a-z])/g, function(match, sep, letter){
        return sep + letter.toUpperCase();
    });

}

/*=========================================
CALCULATE COUNTY STATISTICS
=========================================*/

function calculateCountyRisk() {

    countyStatistics = {};

    if (!facilityLayer) return;

    facilityLayer.eachLayer(function(layer){

        const feature = layer.feature;

        const p = feature.properties || {};

        const county = normalizeCountyName(
            p.COUNTY ||
            p.County ||
            p.county ||
            "Unknown"
        );

        if(!countyStatistics[county]){

            countyStatistics[county]={

                county:county,

                facilities:0,

                risk:"Low",

                color:RISK.low.color

            };

        }

        countyStatistics[county].facilities++;

    });

    classifyRisk();

}


/*=========================================
CLASSIFY RISK
=========================================*/

function classifyRisk(){

    Object.values(countyStatistics).forEach(item=>{

        const total=item.facilities;

        if(total>=THRESHOLD.veryHigh){

            item.risk="Very High";
            item.color=RISK.veryHigh.color;

        }

        else if(total>=THRESHOLD.high){

            item.risk="High";
            item.color=RISK.high.color;

        }

        else if(total>=THRESHOLD.moderate){

            item.risk="Moderate";
            item.color=RISK.moderate.color;

        }

        else{

            item.risk="Low";
            item.color=RISK.low.color;

        }

    });

}


/*=========================================
GET COUNTY RISK
=========================================*/

function getCountyRisk(countyName){

    return countyStatistics[countyName] || {

        county:countyName,

        facilities:0,

        risk:"Low",

        color:RISK.low.color

    };

}

/*=========================================
STYLE COUNTY
=========================================*/

function styleCounty(feature){

    const county=normalizeCountyName(
        feature.properties.adm1_name ||
        feature.properties.COUNTY ||
        feature.properties.County ||
        "Unknown"
    );

    const info=getCountyRisk(county);

    return{

        color:"#444",

        weight:1,

        fillColor:info.color,

        fillOpacity:0.65

    };

}


/*=========================================
UPDATE COUNTY COLORS
=========================================*/

function updateCountyRiskMap(){

    if(!countyLayer) return;

    countyLayer.setStyle(function(feature){

        return styleCounty(feature);

    });

}

/*=========================================
TOP TEN COUNTIES
=========================================*/

function topTenCounties(){

    return Object.values(countyStatistics)

        .sort((a,b)=>b.facilities-a.facilities)

        .slice(0,10);

}
