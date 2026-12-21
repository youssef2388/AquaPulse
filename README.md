# AquaPulse · Machine learning for tilapia ponds

[**Explore AI Lab**](https://youssef2388.github.io/AquaPulse/#ai) · [**Open Live 3D**](https://youssef2388.github.io/AquaPulse/#live) · [**Explore the dashboard**](https://youssef2388.github.io/AquaPulse/#overview) · [**Interactive diagram**](https://youssef2388.github.io/AquaPulse/architecture.html?theme=dark)

[![AquaPulse presentation cover with the project team and supervisors](media/aquapulse-presentation.png)](https://youssef2388.github.io/AquaPulse/#live)

Can a model flag risk in a tilapia pond three hours in advance? Our AI course project used 4,383 hourly observations of water temperature, dissolved oxygen, pH and turbidity. The 3D simulation lets you explore what the readings mean. Open **AI Lab** and compare 28.0°C and 28.1°C with the other readings fixed.

### From water readings to the 3D pond

Three models answer different questions about the pond. Is it at risk now? What is the estimated survival rate? Could conditions become risky in three hours?

[**Explore the interactive diagram ↗**](https://youssef2388.github.io/AquaPulse/architecture.html?theme=dark) · Select a model to see its test results, or trace a route through the pond simulation.

[![AquaPulse architecture showing the three models, saved predictions, scenario matching and the two pond views](media/architecture.png)](https://youssef2388.github.io/AquaPulse/architecture.html?theme=dark)

The left side shows how we evaluated the models offline. On the right, the browser uses saved predictions for matching scenarios and estimates other results from nearby examples. The trained models stay out of the demo.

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

Use the clapperboard or press **V** to tour the pond. The graphics slider has ten levels. Start at **Fast 3D · Medium (50%)**. Try 60% or 70% for sharper fish and water before switching to the Original renderer at 80–100%. Choose **Auto** for adaptive graphics. Tap **AI Lab** for the project, team and a short preview of the **AP-R2** sensor concept.

### Nabda in Overview

Drag the fish, tap to chat, or try the keyboard in **Overview**. Use **1–8** for tricks, **9** for a tour of the three indicators and **T** to hide or show Nabda. Move with **Numpad 1 / 3 / 5 / 2** (left / right / up / down), swim around the edge with **Numpad 8** and press **Esc** to return. Live 3D keeps its own keyboard controls.

### How to read the results

- **AI Lab** compares four saved examples from the original models independently of the live simulator.
- **Recorded** means the demo found saved outputs from the original models for matching readings and changes in temperature, oxygen and pH.
- **Approximate** means the demo estimated the outputs from nearby examples. Free adjustments can produce different values from the original models.
- The simulator also applies stress effects. Survival and risk indicators are educational illustrations. The application receives no measurements from a physical pond and should not be used to operate one.

The current web build runs locally in the browser using sample outputs. It requires WebGL 2 for the pond. The dashboard can be opened separately.

### Project team

Youssef El-Rayes · Mohamed Sherif · Abdallah Mohamed · Ahmed El-Alfy · Ahmed Khalifa

Supervised by Dr. Lamiaa Menshawy and Eng. Amal Yasser.
