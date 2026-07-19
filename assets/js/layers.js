/*=========================================
LOAD COUNTIES
=========================================*/

async function loadCountyLayer() {

    try {

        const response = await fetch(DATA.counties);

        const geojson = await response.json();

        countyLayer = L.geoJSON(geojson, {

            style: COUNTY_STYLE,

            onEachFeature: function(feature, layer) {

                const county =
                    feature.properties.adm1_name ||
                    feature.properties.COUNTY ||
                    feature.properties.County ||
                    "Unknown County";

                layer.bindTooltip(county, {
                    sticky: true
                });

            }

        });

        countyLayer.addTo(map);

        console.log("County layer loaded.");

    } catch (err) {

        console.error("County layer error:", err);

    }

}

/*=========================================
LOAD FACILITIES
=========================================*/

async function loadFacilityLayer() {

    try {

        const response = await fetch(DATA.facilities);

        const geojson = await response.json();

        facilityLayer = L.geoJSON(geojson, {

            pointToLayer: function(feature, latlng) {

                return L.circleMarker(latlng, MARKER);

            },

            onEachFeature: function(feature, layer) {

                createFacilityPopup(feature, layer);

            }

        });

        markerCluster.clearLayers();

        markerCluster.addLayer(facilityLayer);

        map.addLayer(markerCluster);

        console.log("Facility layer loaded.");

    } catch (err) {

        console.error("Facility layer error:", err);

    }

}


/*=========================================
REFRESH LAYERS
=========================================*/

function refreshLayers() {

    if (countyLayer) {

        map.removeLayer(countyLayer);

    }

    if (markerCluster) {

        markerCluster.clearLayers();

    }

    loadCountyLayer();

    loadFacilityLayer();

}

/*=========================================
ZOOM TO FACILITIES
=========================================*/

function zoomToFacilities() {

    if (facilityLayer) {

        map.fitBounds(facilityLayer.getBounds(), {

            padding: [30, 30]

        });

    }

}