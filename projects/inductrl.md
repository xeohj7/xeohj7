[Profile](../README.md)　/　[Projects](../PROJECTS.md)

# Mixing control using turbidity and motor power

> **InduCTRL · Advantech AIoT InnoWorks** · Sep–Dec 2026

[View architecture on GitHub ↗](https://github.com/xeohj7/InduCTRL)

**My role** · Designing mixing trials, connecting the motor and sensors, and comparing turbidity readings with visible settling.

[View the poster](#poster) · [Full resolution](../assets/inductrl-poster.jpg)

## Why the mixer stopped early

We varied calcium carbonate loading from 0.01 to 3 g in 1 L of water. As the loading approached 1 g, a stopping rule tuned for smaller doses stopped the motor too soon. The upper sensor reading stabilized even when powder remained on the bottom.

I monitored the sensor voltage and visible sediment for 30 seconds after shutdown. We assessed whether to restart the motor separately from whether the batch met the final mixing criterion.

![InduCTRL mixing rig](../assets/inductrl-bench.jpg)

## Instrumentation and control

I reviewed specifications for the 24 V DC motor and driver and connected the impeller and relay. When readings stayed constant despite visible changes, I checked the ADAM-3600 input, power and connections, then replaced the faulty sensor.

| Function | Prototype implementation |
|---|---|
| Measurement | ADAM-3600 AI_0 for SEN0189 turbidity voltage, ESP32 for temperature and INA226 for motor power |
| Monitoring | MIC-711D with EdgeLink and Modbus TCP for local monitoring and CSV logging |
| Actuation | ADAM-3600 DO_0 switched a relay connected to the DMA-50-SD motor driver |

<details><summary>Prototype and control hardware</summary>

![Mixer assembly](../assets/mixer.jpg)

</details>

### Interpreting the mixing index

The prototype weighted turbidity stability at 60% and power stability at 40%, with a temperature correction to minimum mixing time. The **36%** on the dashboard describes signal stability. Particle uniformity requires separate measurement.

![Live motor power, turbidity voltage and temperature](../assets/inductrl-monitor.png)

In nine separate trials with undisclosed powder loads, six runs ended automatically, two reached the restart limit and one ended manually. An automatic stop alone does not establish dispersion quality.

## Comparing controller and operator timing

Our team reviewed **8,014 rows from 11 runs** recorded on December 13. The controller considered restarting after 4 seconds and decided at 10 seconds. The median time to an operator restart was **49 seconds**.

| Observation | Implication |
|---|---|
| 51 of 55 restarts occurred after 10 seconds | Compare decisions at matched times within the 4–10 second window. |
| In 54 of 55 intervals, the initial and final two-second voltage means differed by at most 0.02 V | Evaluate slope and variability alongside voltage change. |
| 98.3% of recorded intervals were 1 second despite a nominal 0.5-second setting | Define windows using timestamps. |

## Offline classification of wait and restart decisions

After filtering, 31 stationary intervals yielded 31 restart examples and 31 inferred wait examples. We used recorded restart times. We inferred waiting from timing, with 30 of 31 examples at 10 seconds. We held out one complete run at a time for evaluation.

| Model | Correct | Accuracy |
|---|---:|---:|
| Logistic regression with signed and absolute voltage change | 34/62 | 54.8% |
| Logistic regression with seven turbidity features | 38/62 | 61.3% |
| Gaussian kernel ridge regression with seven features | 41/62 | 66.1% |

<details><summary>Accuracy and coverage by distance from the decision boundary</summary>

| Minimum percentile | Coverage | Deferred | Correct | Accuracy |
|---|---:|---:|---:|---:|
| All cases | 100% | 0 | 41/62 | 66.1% |
| 25th | 72.6% | 17 | 33/45 | 73.3% |
| 50th | 54.8% | 28 | 25/34 | 73.5% |
| 75th | 27.4% | 45 | 15/17 | 88.2% |

</details>

## Further validation

A follow-up study would record explicit wait and restart choices at matched times and test a three-input model using signed voltage change, absolute change and deviation from a formulation reference. Deployment on the MIC-711D remains unverified.

To compare fixed-time, rule-based and learned control, we would first match batches for visible sediment at the same observation time. We would then compare motor runtime including restarts, total elapsed time and motor energy in Wh.

<a name="poster"></a>
## Advantech AIoT InnoWorks 2026

The poster’s **88.2%** applies to the 17 selected examples (27.4% coverage), with 45 deferred. Accuracy across all 62 examples was **66.1%**. Neither figure measures autonomous batch completion.

[![InduCTRL project poster](../assets/inductrl-poster.jpg)](../assets/inductrl-poster.jpg)

---

[Projects](../PROJECTS.md)　·　[Next — Battery Recycling · Capstone](./flotation.md)
