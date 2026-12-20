# AquaPulse

Interactive tilapia pond simulation and water-quality dashboard. The default view is **Live 3D**. Select **Overview** to edit readings and inspect forecasts. Both views share simulation state in the current tab.

Download **AquaPulse.html** and open it in a modern browser, or serve this folder over HTTP and open **index.html**. WebGL 2 is required for the pond. The dashboard works without WebGL. No installation, backend or API key is required. Open `#overview` directly to skip the 3D download. The standalone file is a separate offline option and is never fetched by the website.

The fish button opens Nabda, a local Arabic and English guide. Graphics start on High. A sustained low frame rate can trigger a suggestion. Manual quality stays fixed. Select Auto to allow gradual changes when frame rate stays low or recovers. Fullscreen depends on browser support.

This is a simulation. Predictions use the bundled project models. No sensor records are sent to a server. Keep the files private if the models must stay private.
