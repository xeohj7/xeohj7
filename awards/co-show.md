[Profile](../README.md)　/　[Awards](../AWARDS.md)

# Pouch-cell layout and wiring for a humanoid robot

> **CO-SHOW · Busan Mayor’s Award** · 28 Nov 2025

**My role** · I fabricated electrodes, designed the pack layout in AutoCAD, wired the cells in parallel and managed the team’s budget.

## Key results

| Metric | Result |
|---|---|
| Award | Busan Mayor’s Award |
| Pouch-cell capacity | ≈380 mAh per cell |
| Cells in parallel | 2 → 4 |
| Robot runtime | ≈60 minutes with the revised pack |
| Dry coating thickness | 30–31 µm per face across six samples on October 2 and 10 |

## Designing for a fixed battery compartment

The competition evaluated capacity relative to pack size. Each pouch cell provided approximately 380 mAh. Adding cells left less space for the tabs, protection board and connector, so I mapped the cell positions and wire routing together in AutoCAD.

## Double-sided NCM811 cathode fabrication

I worked on coating both sides of the current collector for the robot’s pouch cells. The first side had to dry flat enough for us to coat the reverse. I compared the coating settings with the thickness of each face after drying and roll pressing.

### From curling to repeatable two-sided coatings

In September, a 148 µm coating setting yielded a 41 µm dry layer on the first face of sample 0918_1. The coating was uneven and the foil curled, preventing us from coating the reverse. At 133 µm on September 29, both faces dried to 31 µm, but the slurry was too fluid.

We kept the 133 µm setting and reduced the NMP volume from 4,000 µL to 3,600–3,700 µL. Across **six samples on October 2 and 10**, both faces measured **30–31 µm** after drying. The recorded thicknesses were unchanged after pressing.

| Coated current collector | Electrode surfaces |
|:---|:---|
| ![Coated current collector](../assets/coating.jpg) | ![Electrode surfaces](../assets/pair.jpg) |

*Photographs from the SBRC September project report.*

### Adjusting viscosity and removing bubbles

On October 16, the slurry appeared unusually viscous. Two samples prepared at the same nominal settings measured 33 and 100 µm per face after drying. We increased NMP to 3,800 µL for the next trial. On October 20, we also used a desiccator to remove bubbles before coating and observed a smoother surface.

| October 20 sample | After drying | After pressing | Reduction |
|---|---:|---:|---:|
| First | 39 µm | 34 µm | 12.8% |
| Second | 41.5 µm | 36.5 µm | 12.0% |

Both samples lost 5 µm per face during pressing. The October 23 recipe specified a **20% reduction** in coating thickness, excluding the foil. The October 20 measurements provide a baseline for that target. Several conditions changed across trials, so the measurements cannot isolate the effect of NMP alone.

<details><summary>Fabrication log · September 17–October 20, 2025</summary>

All thicknesses are in µm. Paired readings refer to opposite faces. A dash indicates an unrecorded measurement. Solids values follow the fabrication log.

| Date | Sample | NMP (µL) | Solids (wt%) | Setting per face | Dried | Pressed |
|---|---|---:|---:|---:|---:|---:|
| Sep 17 | 0917_1 | 4,000 | 52 | 103 | 25 / 25 | 22 / 22 |
| Sep 18–19 | 0918_1 | 4,050 | 51.7 | 148 | 41 / — | — |
| Sep 18–19 | 0918_2 | 4,000 | 52 | 148 | 41 / — | — |
| Sep 29 | 0929_1 | 4,000 | 52 | 133 | 31 / 31 | 31 / 31 |
| Oct 2 | 1002_1-1 | 3,600 / 3,700 | 54.6 / 54 | 133 | 31 / 31 | 31 / 31 |
| Oct 2 | 1002_1-2 | 3,700 | 54 | 133 | 31 / 31 | 31 / 31 |
| Oct 2 | 1002_2 | 3,700 | 54 | 133 | 30 / 30 | 30 / 30 |
| Oct 10 | 1010_1-1 | 3,700 | 54 | 133 | 31 / 31 | 31 / 31 |
| Oct 10 | 1010_1-2 | 3,700 | 54 | 133 | 30 / 30 | 30 / 30 |
| Oct 10 | 1010_2 | 3,700 | 54 | 133 | 31 / 31 | 31 / 31 |
| Oct 16 | 1016_1 | 3,700 | 54 | 133 | 33 / 33 | 33 / 33 |
| Oct 16 | 1016_2 | 3,700 | 54 | 133 | 100 / 100 | 100 / 100 |
| Oct 17 | 1017_1 | 3,800 | 54 | 143 | 40 / 40 | 37.5 / 37.5 |
| Oct 17 | 1017_2 | 3,800 | 54 | 143 | 40 / 40 | 37.5 / 37.5 |
| Oct 20 | First | 3,800 | 54 | 133 | 39 / 39 | 34 / 34 |
| Oct 20 | Second | 3,800 | 54 | 133 | 41.5 / 41.5 | 36.5 / 36.5 |

The duplicate entry for 0929_1 appears once. The 100 µm reading for 1016_2 is retained as recorded. We excluded the tape-marked area of 1017_2 from use.

</details>

### October 23 formulation and process

The dry blend contained **90% NCM811, 6% Super P and 4% PVDF** by mass. We coated each face at a setting of **133 µm** and a speed of **3 mm/s**.

<details><summary>Batch composition and processing conditions</summary>

| Component | Function | Batch quantity |
|---|---|---:|
| NCM811 | Active material | 4.000 g |
| Super P carbon black | Conductive additive | 0.267 g |
| PVDF | Binder | 0.178 g |
| NMP | Solvent | 3.898 g (3,800 µL) |

The listed masses give 4.445 g of solids in 8.343 g of slurry, or 53.3 wt% solids. The recipe lists 54 wt%. The binder premix is labeled 5 wt% PVDF. Using the full listed solvent mass gives 4.37 wt% PVDF in the premix.

1. **Binder premix.** We mixed PVDF and NMP with seven zirconia balls in two one-minute intervals at 1,700 rpm.
2. **Slurry mixing.** After adding NCM811 and Super P, we repeated a five-minute interval followed by a one-minute interval three times at 1,700 rpm.
3. **Collector preparation.** We split 15 cm wide foil lengthwise into two strips or used 9 cm wide foil.
4. **Coating and drying.** We dried the first coated face at 80 °C for 30 minutes, then coated the reverse and dried it at 80 °C for one hour.
5. **Roll pressing.** We subtracted the foil thickness from the total dry thickness, multiplied the remaining thickness by 0.8 and added the foil thickness back to set the target.
6. **Storage.** We labeled the electrodes and stored them between sheets of release paper in a desiccator.

</details>

## Parallel cell assembly and PCB integration

I wired the pouch cells in parallel using the tab positions and wire routes I had mapped in AutoCAD. We attached the protection circuit board (PCB) and connected the pack to the robot’s power connector. I checked the wiring against the drawing and inspected the terminals with my teammates.

We used a bench power supply to charge the pack at low current, followed by a constant-voltage (CV) phase.

| Cell tabs and wiring | Protection board and connector |
|:---|:---|
| ![Cell tabs and wiring](../assets/coshow-0310.jpg) | ![Protection board and connector](../assets/coshow-0309.jpg) |

<details><summary>Pack mass measurements</summary>

| 30.693 g | 33.966 g |
|:---|:---|
| ![30.693 g](../assets/coshow-0347.jpg) | ![33.966 g](../assets/coshow-0343.jpg) |

Packaging and wiring differed between the two measurements, so these values cannot isolate the effect of a design change.

</details>

## Why the robot lost power while standing up

The robot powered on but lost power as it tried to stand. We suspected that insufficient pressure during assembly had left the lithium metal in poor contact with the electrode. We could not confirm this mechanism from the start-up test alone.

For the next prototype, we used graphite together with lithium metal. We also increased the number of cells connected in parallel from two to four and rerouted the wiring.

## Robot test

[![Our humanoid robot moves its arms on stage during the 2025 CO-SHOW competition.](../assets/coshow-robot-demo.jpg)](https://xeohj7.github.io/xeohj7/awards/co-show.html#robot-demo)

[Watch the robot demo · 8 sec](https://xeohj7.github.io/xeohj7/awards/co-show.html#robot-demo)

| Terminal check | Standing test |
|:---|:---|
| ![Terminal check](../assets/coshow-probe.jpg) | ![Standing test](../assets/coshow-robot.jpg) |

The revised pack powered the robot for **about one hour**. Because the electrode composition, cell count and wiring all changed, we could not determine how much each change contributed to the result.

---

[Awards](../AWARDS.md)　·　[Next — Mini Car Battery Challenge · 2nd Place](./mini-car.md)
