import { useEffect, useRef } from 'react';
import {
  Cartesian3,
  createOsmBuildingsAsync,
  Ion,
  Math as CesiumMath,
  Terrain,
  Viewer,
} from 'cesium';
import 'cesium/Build/Cesium/Widgets/widgets.css';

Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ION_TOKEN;

function App() {
  const cesiumContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cesiumContainerRef.current) return;

    const viewer = new Viewer(cesiumContainerRef.current, {
      terrain: Terrain.fromWorldTerrain(),
    });

    // Fly the camera to San Francisco at the given longitude, latitude, and height.
    viewer.camera.flyTo({
      destination: Cartesian3.fromDegrees(-122.4175, 37.655, 400),
      orientation: {
        heading: CesiumMath.toRadians(0.0),
        pitch: CesiumMath.toRadians(-15.0),
      },
    });

    // Add Cesium OSM Buildings, a global 3D buildings layer.
    const addOsmBuildings = async () => {
      const buildingTileset = await createOsmBuildingsAsync();
      viewer.scene.primitives.add(buildingTileset);
    };

    addOsmBuildings();

    return () => {
      viewer.destroy();
    };
  }, []);

  return (
    <div
      ref={cesiumContainerRef}
      id="cesiumContainer"
      style={{ width: '100vw', height: '100vh' }}
    />
  );
}

export default App;
