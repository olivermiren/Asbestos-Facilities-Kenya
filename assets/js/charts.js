/*==========================================================
 Asbestos Facilities in Kenya
 Charts Module
==========================================================*/

let facilitiesChart = null;
let riskChart = null;
let topChart = null;

/*=========================================
DESTROY EXISTING CHARTS
=========================================*/

function destroyCharts(){

    if(facilitiesChart){

        facilitiesChart.destroy();

    }

    if(riskChart){

        riskChart.destroy();

    }

    if(topChart){

        topChart.destroy();

    }

}


/*=========================================
FACILITIES BY COUNTY
=========================================*/

function createFacilitiesChart(){

    const ctx=document
        .getElementById("facilitiesChart")
        .getContext("2d");

    const labels=[];
    const values=[];

    Object.values(countyStatistics)

    .sort((a,b)=>b.facilities-a.facilities)

    .forEach(item=>{

        labels.push(item.county);

        values.push(item.facilities);

    });

    facilitiesChart=new Chart(ctx,{

        type:"bar",

        data:{

            labels:labels,

            datasets:[{

                label:"Facilities",

                data:values,

                backgroundColor:"#198754"

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{

                    display:false

                }

            }

        }

    });

}


/*=========================================
RISK DISTRIBUTION
=========================================*/

function createRiskChart(){

    const ctx=document
        .getElementById("riskChart")
        .getContext("2d");

    let low=0;
    let moderate=0;
    let high=0;
    let veryHigh=0;

    Object.values(countyStatistics).forEach(item=>{

        if(item.risk==="Low") low++;

        if(item.risk==="Moderate") moderate++;

        if(item.risk==="High") high++;

        if(item.risk==="Very High") veryHigh++;

    });

    riskChart=new Chart(ctx,{

        type:"pie",

        data:{

            labels:[

                "Low",

                "Moderate",

                "High",

                "Very High"

            ],

            datasets:[{

                data:[

                    low,

                    moderate,

                    high,

                    veryHigh

                ],

                backgroundColor:[

                    "#198754",

                    "#FFC107",

                    "#FD7E14",

                    "#DC3545"

                ]

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false

        }

    });

}


/*=========================================
TOP TEN COUNTIES
=========================================*/

function createTopChart(){

    const ctx=document
        .getElementById("topChart")
        .getContext("2d");

    const top=topTenCounties();

    topChart=new Chart(ctx,{

        type:"bar",

        data:{

            labels:top.map(i=>i.county),

            datasets:[{

                data:top.map(i=>i.facilities),

                backgroundColor:"#146C43"

            }]

        },

        options:{

            indexAxis:"y",

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{

                    display:false

                }

            }

        }

    });

}

/*=========================================
UPDATE ALL CHARTS
=========================================*/

function refreshCharts(){

    destroyCharts();

    createFacilitiesChart();

    createRiskChart();

    createTopChart();

}
