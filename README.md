# AquaPulse · Machine learning for tilapia ponds

[**Explore AI Lab**](https://youssef2388.github.io/AquaPulse/#ai) · [**Open Live 3D**](https://youssef2388.github.io/AquaPulse/#live) · [**Explore the dashboard**](https://youssef2388.github.io/AquaPulse/#overview) · [**Interactive diagram**](https://youssef2388.github.io/AquaPulse/architecture.html?theme=dark)

[![AquaPulse presentation cover with the project team and supervisors](media/aquapulse-presentation.png)](https://youssef2388.github.io/AquaPulse/#live)

Can a model flag risk in a tilapia pond three hours in advance? Our AI course project used 4,383 hourly observations of water temperature, dissolved oxygen, pH and turbidity. The 3D simulation lets you explore what the readings mean. Open **AI Lab**, move the temperature from 28.0°C to 28.1°C and watch the three answers change.

### From water readings to the 3D pond

Three models answer different questions about the pond. Is it at risk now? What is the estimated survival rate? Could conditions become risky in three hours?

[**Explore the interactive diagram ↗**](https://youssef2388.github.io/AquaPulse/architecture.html?theme=dark) · Select a model to see its test results, or trace a route through the pond simulation.

[![AquaPulse architecture showing the three models, saved predictions, scenario matching and the two pond views](media/architecture.png)](https://youssef2388.github.io/AquaPulse/architecture.html?theme=dark)

The left side shows how we evaluated the models offline. On the right, the browser reads saved predictions. The trained models stay out of the demo: the site carries their saved answers for 138,600 combinations of readings, each with the water falling, steady or rising in the last hour.

<sub>Diagram created with [Archify](https://github.com/tt-a1i/archify). [Runtime notices](docs/archify/NOTICE).</sub>

### Evaluation on the project dataset

| Task | Model | Held-out results |
| --- | --- | --- |
| 1 · Current pond status | Decision tree classifier | 100% accuracy on 877 readings (141 at risk and 736 stable) |
| 2 · Estimated survival | Random forest regressor | R² = 0.99988, mean absolute error of 0.0014 percentage points |
| 3 · Risk three hours ahead | Random forest classifier | 99.89% accuracy (875/876), 100% at-risk recall (141/141) |

We excluded target-revealing columns and compared four classifiers for current status. For the forecast, we added hourly changes and aligned each example with the label three hours later. We used 80/20 random splits, stratified for classification, because the last fifth of the time series contained no at-risk examples. Nearby readings may be similar. These scores describe the split we tested. Performance on future seasons and new farms still needs field validation.

### Try a scenario

1. In **Live 3D**, open **Controls** and choose **Reset pond**.
2. Choose **Critical** to simulate extreme conditions. Watch the fish and inspect the health, survival and three-hour risk indicators.
3. Start **PID Recovery** and look at the aerator. Open **Overview** to explore the readings or try different inputs.

Use the clapperboard or press **V** to tour the pond.

### Graphics

Ten progressive feature levels, set with **−** and **+**, tuned so phones step smoothly from ultra-light 60 FPS all the way to rich ~30 FPS lighting and reflections without crashing:

- **1–2 · Lite:** Single-pass renderer with a baked conservatory room and zero offscreen effects for any phone.
- **3–5 · Fast 3D:** Full 3D conservatory, Nile sky, plants and paddlewheel in one pass (adding hardware MSAA at level 5).
- **6–8 · Enhanced 3D:** Builds live on Fast 3D MSAA with zero reload — per-pixel lighting, underwater caustics and Fresnel glass (6); polished floor mirror, dynamic sun shadow and richer water (7); underwater sunbeam god-rays, 4-ray mirror and the AP-R2 sensor model (8).
- **9–10 · Original:** The full PBR cinema renderer — **Original · Low** (9, shadows & bloom) and **Original · Full** (10, SSAO, SMAA, volumetric passes & 3K shadows) for flagship devices and PCs.

Starts cleanly on **Level 6 (Enhanced · Lighting)** with zero surprise auto-reloads — tap any FPS suggestion or slide freely in **Graphics** (levels 5–8 switch instantly without reloading). **Save a Snapshot** downloads the pond as you see it.

### AI Lab

Move the four readings, choose whether temperature, oxygen and pH were falling, steady or rising in the last hour, and read the answers of the three trained models. The chart shows how the three-hour risk changes with temperature. Send the same water to Live 3D, bring the pond's readings back, or try the short game: five ponds, and you guess what the model says. The page also holds the test results, the **AP-R2** sensor concept and the team.

### Nabda

Tap the fish to chat in English, Arabic or Franco. Nabda answers questions about the project, tries readings for you (“what if oxygen is 4”), and works the pond: “make it night”, “feed the fish”, “heatwave”, “rescue the fish”. Say “show me around” for a guided tour. Every answer is written in advance and worked out in the browser.

Drag the fish anywhere. In **Overview**, use **1–8** for tricks, **9** for a tour of the three indicators and **T** to hide or show Nabda. Move with **Numpad 1 / 3 / 5 / 2** (left / right / up / down), swim around the edge with **Numpad 8** and press **Esc** to return. Live 3D keeps its own keyboard controls.

### How to read the results

- **Recorded** means the exact saved answer of the original models for these readings. Beyond the range the models were trained on, their answers stop changing, so the nearest trained value is the exact answer there too.
- **Approximate** means the change in the last hour falls between the saved cases, so the demo shows the nearest one.
- Live 3D and Overview also apply the stress the fish would feel. AI Lab shows the models alone. Survival and risk indicators are educational illustrations. The application receives no measurements from a physical pond and should not be used to operate one.

The current web build runs locally in the browser using saved outputs. It requires WebGL 2 for the pond. The dashboard can be opened separately.

### Project team

Youssef El-Rayes · Mohamed Sherif · Abdallah Mohamed · Ahmed El-Alfy · Ahmed Khalifa

Supervised by Dr. Lamiaa Menshawy and Eng. Amal Yasser.
