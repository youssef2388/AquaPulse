# AquaPulse · Machine learning for tilapia ponds

[**Explore AI Lab**](https://youssef2388.github.io/AquaPulse/#ai) · [**Open Live 3D**](https://youssef2388.github.io/AquaPulse/#live) · [**Explore the dashboard**](https://youssef2388.github.io/AquaPulse/#overview)

[![AquaPulse interactive tilapia pond](media/ai-cover.jpg)](https://youssef2388.github.io/AquaPulse/#live)

Can a model flag risk in a tilapia pond three hours in advance? Our AI course project used 4,383 hourly observations of water temperature, dissolved oxygen, pH and turbidity. The 3D simulation lets you explore what the readings mean. Open **AI Lab** and compare 28.0°C and 28.1°C with the other readings fixed.

### Evaluation on the project dataset

| Task | Model | Held-out results |
| --- | --- | --- |
| Current pond status | Decision tree classifier | 877 of 877 correct |
| Estimated survival | Random forest regressor | Mean absolute error of 0.0014 percentage points |
| Risk three hours ahead | Random forest classifier | 141 of 141 at-risk cases flagged, 1 false alarm in 735 stable cases |

We excluded target-revealing columns and compared four classifiers for current status. For the forecast, we added hourly changes and aligned each example with the label three hours later. We used 80/20 random splits, stratified for classification, because the last fifth of the time series contained no at-risk examples. Nearby readings may be similar. These scores describe the split we tested. Performance on future seasons and new farms still needs field validation.

### Try a scenario

1. In **Live 3D**, open **Controls** and choose **Reset pond**.
2. Choose **Critical** to simulate extreme conditions. Watch the fish and inspect the health, survival and three-hour risk indicators.
3. Start **PID Recovery** and look at the aerator. Open **Overview** to explore the readings or try different inputs.

Use the clapperboard or press **V** to tour the pond. The graphics slider moves from faster rendering on the left to more detail on the right. Choose **Auto** for adaptive graphics. Tap **AI Lab** for the project, team and a short preview of the **AP-R2** sensor concept.

### How to read the results

- **AI Lab** compares four saved examples from the original models independently of the live simulator.
- **Recorded** means the demo found saved outputs from the original models for matching readings and changes in temperature, oxygen and pH.
- **Approximate** means the demo estimated the outputs from nearby examples. Free adjustments can produce different values from the original models.
- The simulator also applies stress effects. Survival and risk indicators are educational illustrations. The application receives no measurements from a physical pond and should not be used to operate one.

The current web build runs locally in the browser using sample outputs. It requires WebGL 2 for the pond. The dashboard can be opened separately.

### Project team

Youssef El-Rayes · Mohamed Sherif · Abdallah Mohamed · Ahmed El-Alfy · Ahmed Khalifa

Supervised by Dr. Lamiaa Menshawy and Eng. Amal Yasser.
