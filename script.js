require([
  "esri/Map",
  "esri/views/MapView",
  "esri/layers/CSVLayer",
  "esri/symbols/SimpleMarkerSymbol",
  "esri/renderers/SimpleRenderer"
], function(Map, MapView, CSVLayer, SimpleMarkerSymbol, SimpleRenderer) {

  var url = "https://raw.githubusercontent.com/orhuna/WebGIS_SLU_M1/main/Module%202/stl_crime_wgs_84.csv";

  // Make CSVLayer with provided URL
  var csvLayer = new CSVLayer({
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

  var map = new Map({
    basemap: "streets"
  });

  map.add(csvLayer);

  var view = new MapView({
    container: "viewDiv",
    map: map,
    center: [-90.2, 38.6], 
    zoom: 11
  });
});
