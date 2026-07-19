/*==========================================================
 Asbestos Facilities in Kenya
 Statistics Module
==========================================================*/

function updateStatistics() {

    if (!facilityLayer) return;

    // Total Facilities
    const totalFacilities = facilityLayer.getLayers().length;

    document.getElementById("totalFacilities").textContent =
        totalFacilities;

    document.getElementById("statFacilities").textContent =
        totalFacilities;

    // County Statistics
    const counties = Object.keys(countyStatistics);

    document.getElementById("affectedCounties").textContent =
        counties.length;

    document.getElementById("statCounty").textContent =
        counties.length;

    // Highest County
    let highestCounty = "-";
    let highestValue = 0;

    Object.values(countyStatistics).forEach(item => {

        if (item.facilities > highestValue) {

            highestValue = item.facilities;
            highestCounty = item.county;

        }

    });

    document.getElementById("highestCounty").textContent =
        highestCounty;

    document.getElementById("statHighest").textContent =
        highestCounty;

    document.getElementById("highestCount").textContent =
        highestValue;

    // High Risk Counties
    const highRisk = Object.values(countyStatistics).filter(item =>
        item.risk === "High" || item.risk === "Very High"
    );

    document.getElementById("highRiskCounties").textContent =
        highRisk.length;

    // Average Facilities
    const average =
        counties.length > 0
            ? (totalFacilities / counties.length).toFixed(1)
            : 0;

    document.getElementById("averageFacilities").textContent =
        average;

}


/*=========================================
COUNTY RANKING TABLE
=========================================*/

function populateRankingTable() {

    const tbody =
        document.querySelector("#rankingTable tbody");

    if (!tbody) return;

    tbody.innerHTML = "";

    const ranking =
        Object.values(countyStatistics)

        .sort((a, b) => b.facilities - a.facilities);

    ranking.forEach((item, index) => {

        const row = document.createElement("tr");

        row.innerHTML = `

        <td>${index + 1}</td>

        <td>${item.county}</td>

        <td>${item.facilities}</td>

        <td>

            <span
            class="badge"

            style="background:${item.color}">

            ${item.risk}

            </span>

        </td>

        <td>

            ${item.facilities}

        </td>

        `;

        tbody.appendChild(row);

    });

}


/*=========================================
Note: refreshDashboard() lives in app.js
(it also refreshes charts) — not duplicated
here to avoid two conflicting definitions.
=========================================*/