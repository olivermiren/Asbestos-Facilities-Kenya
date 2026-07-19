# Asbestos Facilities in Kenya
### Interactive Web GIS for Mapping, Monitoring and Visualizing Asbestos-Containing Facilities in Kenya

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Platform](https://img.shields.io/badge/platform-WebGIS-orange.svg)

---

## Overview

The **Asbestos Facilities in Kenya** project is an interactive Web GIS application designed to visualize, explore, and monitor facilities containing asbestos roofing materials across Kenya.

The platform provides environmental professionals, researchers, government agencies, county governments, health organizations, and the public with an easy-to-use interface for viewing asbestos-related spatial information.

The application combines interactive mapping, statistical dashboards, search tools, and spatial analysis to support environmental management, public health planning, and decision-making.

---

## Objectives

The project aims to:

- Map asbestos-containing facilities across Kenya
- Support environmental monitoring and compliance
- Improve access to spatial asbestos information
- Visualize asbestos distribution patterns
- Identify high-risk areas
- Support public health risk assessments
- Facilitate environmental reporting
- Provide a scalable national asbestos inventory

---

# Features

### Interactive Map

- Interactive Leaflet map
- Zoom controls
- Multiple basemaps
- Layer control
- Scale bar
- Fullscreen mode
- Locate user
- Responsive design

---

### Facility Information

- Facility Name
- County
- Sub County
- Facility Type
- Risk Category
- Coordinates

---

### Search Tools

- Search by facility name
- Search by county
- Search by sub-county

---

### Filters

- County filter
- Facility type filter
- Risk level filter

---

### Dashboard

Interactive dashboard displaying:

- Total facilities
- Counties covered
- Total asbestos roof area
- High-risk facilities
- Medium-risk facilities
- Low-risk facilities
- Facilities inspected
- Facilities pending inspection

---

### Charts

The dashboard includes:

- Facilities by County
- Facilities by Risk Category
- Roof Condition Distribution
- Facility Type Distribution
- Inspection Progress
- County Comparison
- Risk Trends

---

### Spatial Analysis

The application supports:

- Spatial querying
- Buffer analysis
- Distance measurements
- Area calculations
- Feature identification
- Coordinate display

---

## Technology Stack

### Frontend

- HTML5
- CSS3
- JavaScript (ES6)

### Mapping

- Leaflet.js

### Visualization

- Chart.js

### UI Framework

- Bootstrap 5

### Icons

- Font Awesome

### Data Format

- GeoJSON

---

# Folder Structure

```
Asbestos-Facilities-Kenya/
│
├── css/
│   ├── style.css
│   ├── dashboard.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── map.js
│   ├── popup.js
│   ├── dashboard.js
│   ├── charts.js
│   ├── search.js
│   └── utils.js
│
├── data/
│   ├── counties.geojson
│   ├── facilities.geojson
│
├── images/
│
├── icons/
│
├── screenshots/
│
├── index.html
├── README.md
├── LICENSE
└── .gitignore
```

---

# Installation

Clone the repository

```bash
git clone https://github.com/mirenoliver/Asbestos-Facilities-Kenya.git
```

Open the project

```bash
cd Asbestos-Facilities-Kenya
```

Open using Visual Studio Code

Run using Live Server

The application will automatically open in your web browser.

---

# Data Requirements

The application is designed to work with GeoJSON datasets.

Example:

```
data/
    facilities.geojson
    counties.geojson
```

Attributes may include:

- Facility Name
- County
- Sub County
- Ward
- Latitude
- Longitude
- Roof Type
- Roof Condition
- Estimated Roof Area
- Risk Level
- Inspection Status

---

# Browser Support

Supported browsers include:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Opera
- Safari

Latest versions are recommended.

---

# Use Cases

The application can be used by:

- National Environment Management Authority (NEMA)
- County Governments
- Ministry of Health
- Environmental Consultants
- GIS Professionals
- Public Health Researchers
- Universities
- NGOs
- Disaster Risk Management Agencies

---

# Future Improvements

Planned enhancements include:

- PostgreSQL/PostGIS integration
- User authentication
- Online editing
- Mobile data collection
- Image uploads
- PDF report generation
- Advanced analytics
- Time-series visualization
- Heat maps
- Risk prediction
- Offline support
- API integration

---

# Performance

The application has been optimized for:

- Fast map rendering
- Responsive interface
- Efficient GeoJSON loading
- Lightweight design
- Cross-browser compatibility

---

# Contributing

Contributions are welcome.

If you would like to improve this project:

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Submit a Pull Request.

---

# Citation

If you use this project in research or publications, please cite:

> Miren, O. (2026). *Asbestos Facilities in Kenya: Interactive Web GIS for Mapping and Monitoring Asbestos-Containing Facilities.*

---

# Acknowledgements

Special appreciation to:

- National Environment Management Authority (NEMA)
- Government of Kenya
- OpenStreetMap Contributors
- Leaflet Community
- Bootstrap Team
- Chart.js Developers
- Font Awesome

---

# Author

**Oliver Miren**

GIS & Remote Sensing Specialist

- Spatial Analysis
- Environmental GIS
- Remote Sensing
- Web GIS Development
- Environmental Monitoring

GitHub:
https://github.com/mirenoliver

---

# License

This project is licensed under the MIT License.

See the LICENSE file for details.

---

## Version

Current Version

**v1.0.0**

---

## Project Status

🟢 Active Development

The project is under continuous improvement with new features and enhancements being added regularly.