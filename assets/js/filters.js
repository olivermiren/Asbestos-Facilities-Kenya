/*==========================================================
 Asbestos Facilities in Kenya
 Filters Module
==========================================================*/

/*=========================================
INITIALIZE FILTERS
=========================================*/

function initializeFilters(){

    populateCountyFilter();

    populateRiskFilter();

    registerFilterEvents();

    registerButtonEvents();

}

/*=========================================
COUNTY FILTER
=========================================*/

function populateCountyFilter(){

    if(typeof countyStatistics==="undefined") return;

    const countySelect=document.getElementById("countyFilter");

    if(!countySelect) return;

    countySelect.innerHTML='<option value="">All Counties</option>';

    const counties=Object.keys(countyStatistics).sort();

    counties.forEach(county=>{

        countySelect.innerHTML += `
            <option value="${county}">
                ${county}
            </option>
        `;

    });

}

/*=========================================
RISK FILTER
=========================================*/

function populateRiskFilter(){

    const risk=document.getElementById("riskFilter");

    if(!risk) return;

    risk.innerHTML=`

        <option value="">All Risk Levels</option>

        <option value="Low">Low</option>

        <option value="Moderate">Moderate</option>

        <option value="High">High</option>

        <option value="Very High">Very High</option>

    `;

}


/*=========================================
EVENTS
=========================================*/

function registerFilterEvents(){

    const county=document.getElementById("countyFilter");

    const risk=document.getElementById("riskFilter");

    const search=document.getElementById("searchFacility");

    if(county){

        county.addEventListener(

            "change",

            applyFilters

        );

    }

    if(risk){

        risk.addEventListener(

            "change",

            applyFilters

        );

    }

    if(search){

        search.addEventListener(

            "keyup",

            applyFilters

        );

    }

}


/*=========================================
APPLY FILTERS
=========================================*/

function applyFilters(){

    const county=document
        .getElementById("countyFilter")
        .value;

    const risk=document
        .getElementById("riskFilter")
        .value;

    const keyword=document
        .getElementById("searchFacility")
        .value
        .toLowerCase();

    markerCluster.clearLayers();

    if(!facilityLayer) return;

facilityLayer.eachLayer(layer=>{

    const p = layer.feature.properties;

    const facility =
        (p["Name of the Institution"] ||
         p.Facility ||
         p.NAME ||
         "")
        .toLowerCase();

    const facilityCounty = normalizeCountyName(
        p.COUNTY ||
        p.County ||
        ""
    );

    const info = getCountyRisk(facilityCounty);

    const countyMatch =
        county === "" ||
        facilityCounty === county;

    const riskMatch =
        risk === "" ||
        info.risk === risk;

    const searchMatch =
        facility.includes(keyword);

    if (

        countyMatch &&
        riskMatch &&
        searchMatch

    ) {

        markerCluster.addLayer(layer);

    }

});

    const viewSelector = document.getElementById("mapView");

    if(viewSelector && viewSelector.value === "heatmap"){

        updateMapView("heatmap");

    }

}


/*=========================================
APPLY / EXPORT BUTTONS
=========================================*/

function registerButtonEvents(){

    const apply=document.getElementById("applyFilters");

    const reset=document.getElementById("resetFiltersBtn");

    const exportCSV=document.getElementById("exportCSV");

    const exportTable=document.getElementById("exportTable");

    if(apply){

        apply.addEventListener("click", applyFilters);

    }

    if(reset){

        reset.addEventListener("click", resetFilters);

    }

    if(exportCSV){

        exportCSV.addEventListener("click", exportFacilitiesCSV);

    }

    if(exportTable){

        exportTable.addEventListener("click", exportRankingCSV);

    }

}

/*=========================================
DOWNLOAD HELPER
=========================================*/

function downloadCSV(rows, filename){

    const csv = rows.map(row =>
        row.map(cell => `"${String(cell).replace(/"/g,'""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = filename;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

}

/*=========================================
EXPORT VISIBLE FACILITIES TO CSV
=========================================*/

function exportFacilitiesCSV(){

    if(!facilityLayer) return;

    const rows = [["Institution", "County", "Sub County", "Latitude", "Longitude"]];

    facilityLayer.eachLayer(layer => {

        if(!markerCluster.hasLayer(layer)) return;

        const p = layer.feature.properties;

        rows.push([

            p["Name of the Institution"] || "",

            p.County || "",

            p["Sub county"] || "",

            (p.Latitude !== undefined && p.Latitude !== null) ? p.Latitude : "",

            (p.Longitude !== undefined && p.Longitude !== null) ? p.Longitude : ""

        ]);

    });

    downloadCSV(rows, "asbestos_facilities.csv");

}

/*=========================================
EXPORT COUNTY RANKING TABLE TO CSV
=========================================*/

function exportRankingCSV(){

    const rows = [["Rank", "County", "Facilities", "Risk Level"]];

    Object.values(countyStatistics)

        .sort((a,b) => b.facilities - a.facilities)

        .forEach((item, index) => {

            rows.push([index + 1, item.county, item.facilities, item.risk]);

        });

    downloadCSV(rows, "county_ranking.csv");

}

/*=========================================
RESET FILTERS
=========================================*/

function resetFilters(){

    document.getElementById("countyFilter").value="";

    document.getElementById("riskFilter").value="";

    document.getElementById("searchFacility").value="";

    markerCluster.clearLayers();

    if(facilityLayer){

    markerCluster.addLayer(facilityLayer);

}

    const viewSelector = document.getElementById("mapView");

    if(viewSelector && viewSelector.value === "heatmap"){

        updateMapView("heatmap");

    }

}