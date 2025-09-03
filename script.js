require([
  "esri/Map",
  "esri/views/MapView",
  "esri/layers/CSVLayer",
  "esri/symbols/SimpleMarkerSymbol",
  "esri/renderers/SimpleRenderer"
], (Map, MapView, CSVLayer, SimpleMarkerSymbol, SimpleRenderer) => {

  const url = "https://raw.githubusercontent.com/orhuna/WebGIS_SLU_M1/main/Module%202/stl_crime_wgs_84.csv";

  // Make CSVLayer with provided URL
  const csvLayer = new CSVLayer({
    url: url,
    title: "St. Louis Crime",
    // Renderer to change symbol color
    renderer: new SimpleRenderer({
      symbol: new SimpleMarkerSymbol({
        color: "#ff0000", 
        size: 7,
        outline: {
          color: [244, 247, 134, 1],
          width: 0.75
        }
      })
    })
  });

  const map = new Map({
    basemap: "streets"
  });

  map.add(csvLayer);

  const view = new MapView({
    container: "viewDiv",
    map: map,
    center: [-90.2, 38.6], 
    zoom: 11
  });
});