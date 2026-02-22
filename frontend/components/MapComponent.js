map.on("click", async (e) => {

  const lat = e.lngLat.lat
  const lon = e.lngLat.lng

  const res = await axios.post("http://127.0.0.1:8000/predict", {
    temperature: 35,
    humidity: 70,
    wind_speed: 3,
    uv_index: 7,
    cloud: 20,
    feels_like: 37
  })

  setData(res.data)

  // Remove old source if exists
  if (map.getSource("heat-source")) {
    map.removeLayer("heat-layer")
    map.removeSource("heat-source")
  }

  map.addSource("heat-source", {
    type: "geojson",
    data: {
      type: "FeatureCollection",
      features: [{
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [lon, lat]
        },
        properties: {
          intensity: res.data.heat_risk_score
        }
      }]
    }
  })

  map.addLayer({
    id: "heat-layer",
    type: "heatmap",
    source: "heat-source",
    paint: {
      "heatmap-weight": ["interpolate", ["linear"], ["get", "intensity"], 0, 0, 100, 1],
      "heatmap-radius": 40,
      "heatmap-intensity": 1
    }
  })

})