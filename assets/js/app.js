/*==========================================================
 Asbestos Facilities in Kenya
 Main Application
 Version 1.0.0
==========================================================*/

document.addEventListener("DOMContentLoaded", async function () {

    console.log("Starting Dashboard...");

    try {

        // Initialize map
        initializeMap();

        // Home / locate / coordinate / legend controls
        addHomeButton();
        addLocateButton();
        addCoordinateControl();
        addLegend();
        setupLocationEvents();

        // Marker cluster group must exist BEFORE facilities are loaded
        initializeMarkerCluster();

        // Load county boundaries
        await loadCountyLayer();

        // Load asbestos facilities
        await loadFacilityLayer();

        // Calculate county risk
        calculateCountyRisk();

        // Apply county colors
        updateCountyRiskMap();

        // Update dashboard statistics
        updateStatistics();

        // Populate ranking table
        populateRankingTable();

        // Draw charts (isolated: a chart error must never block filters)
        try {
            refreshCharts();
        } catch (chartError) {
            console.error("Chart rendering failed:", chartError);
        }

        // Initialize filters
        initializeFilters();

        console.log("Dashboard Loaded Successfully.");

    } catch (error) {

        console.error(error);

    }

});


/*=========================================
REFRESH ENTIRE DASHBOARD
=========================================*/

function refreshDashboard() {

    calculateCountyRisk();

    updateCountyRiskMap();

    updateStatistics();

    populateRankingTable();

    refreshCharts();

}


/*=========================================
GLOBAL ERROR HANDLER
=========================================*/

window.onerror = function(message, source, line, column, error){

    console.error({

        message,

        source,

        line,

        column,

        error

    });

};