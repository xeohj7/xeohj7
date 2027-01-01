[Profile](../README.md)　/　[Projects](../PROJECTS.md)

# Graphite anodes and electrolyte solvents in lithium-ion cells

> **Battery Materials Characterization** · Six laboratory studies · <sub>2025</sub>

I prepared electrode and electrolyte samples, collected microscopy and spectroscopy data, and interpreted the results in six laboratory reports. I used different sample sets to examine cycling effects, compare graphite structures and identify electrolyte solvents.

| Method | Sample | What I measured |
|---|---|---|
| SEM–EDX | Graphite before assembly and after cycling | Particle morphology, coating thickness and the distribution of C, O, F and P |
| XRD | Unassembled graphite anode and an anode from a commercial 18650 cell | Diffraction angle, peak width and graphite interlayer spacing |
| XPS | Anodes before assembly and after 1 and 300 cycles | C 1s binding energies and the relative contributions of surface carbon species |
| FT–IR | Charged anode after 300 cycles | Infrared absorption bands associated with carbonyl and other oxygen-containing groups |
| TGA | Uncycled and cycled anode material | Mass remaining during heating and the effect of nitrogen versus air |
| GC–MS | Electrolyte extracted from a polypropylene separator | Retention times and fragment-ion spectra of organic solvents |

## 1. Electrode thickness and elemental distribution

I compared top views and cross sections of graphite electrodes. Particle boundaries appeared less distinct after 300 cycles. One uncycled cross section appeared thinner than the expected 20–25 µm, so I checked another location and the elemental maps. The images did not establish whether the difference extended across the electrode.

| Before assembly · site 1, 2,000× | Before assembly · site 2, 2,000× |
|:---|:---|
| ![Before assembly · site 1, 2,000×](../assets/sem-a.jpg) | ![Before assembly · site 2, 2,000×](../assets/sem-b.jpg) |

| EDX · discharged after 300 cycles | EDX · charged after 300 cycles |
|:---|:---|
| ![EDX · discharged after 300 cycles](../assets/edx-discharged.jpg) | ![EDX · charged after 300 cycles](../assets/edx-charged.jpg) |

The reported carbon fraction was 99.02% before assembly, 67.35% after 300 cycles in the discharged state and 65.66% in the charged state. Oxygen accounted for 28.94% and 32.01% of the two cycled measurements, respectively. These local EDX readings describe the sampled regions. I used XPS to examine chemical bonding at the surface.

## 2. Graphite crystal structure

| Before assembly | Commercial 18650 anode |
|:---|:---|
| ![Before assembly](../assets/xrd-pristine.png) | ![Commercial 18650 anode](../assets/xrd-18650.png) |

Both XRD patterns showed a strong graphite (002) reflection near **2θ = 26.5°**, corresponding to an interlayer spacing of approximately **3.37 Å**. The 18650 sample showed a broader peak. The electrodes came from different sources, so the comparison cannot isolate the effect of cycling.

## 3. Surface chemistry by XPS

| XPS · charged after 300 cycles | FT–IR · charged after 300 cycles |
|:---|:---|
| ![XPS · charged after 300 cycles](../assets/xps-charged.png) | ![FT–IR · charged after 300 cycles](../assets/ftir-charged.png) |

**XPS** · I fitted the C 1s spectrum and compared the binding energies with reference assignments. The charged electrode after 300 cycles showed components near 284.8 eV (C–C), 286.5 eV (C–O) and 290 eV (carbonate). The carbonate signal was prominent.

## 4. Functional groups by FT–IR

I prepared a KBr pellet and examined the carbonyl region near 1,700 cm⁻¹ and overlapping absorption bands around 1,100 cm⁻¹. These bands support the presence of oxygen-containing groups. Identifying individual decomposition products would require additional evidence.

## 5. Mass loss during heating

| Uncycled anode · nitrogen | Uncycled anode · air |
|:---|:---|
| ![Uncycled anode · nitrogen](../assets/tga-nitrogen.png) | ![Uncycled anode · air](../assets/tga-air.png) |

I compared charged and discharged specimens after 1 and 300 cycles. In a separate comparison, I heated uncycled anode material in two atmospheres. At **1,000 °C**, approximately **77–78% of the initial mass remained in nitrogen**, while almost no residue remained in air. The difference is consistent with carbon oxidation in air. Both curves start near 100% and represent remaining mass despite the original axis labels.

## 6. Electrolyte solvent identification

I extracted electrolyte from a polypropylene separator with dichloromethane, then compared GC–MS retention times and fragmentation patterns with library spectra.

| Retention time | Tentative assignment | Interpretation |
|---|---|---|
| 2.146 min | Dichloromethane | Extraction solvent |
| 6.036 min | Diethyl carbonate (DEC) | Electrolyte solvent candidate |
| 12.865 min | Ethylene carbonate (EC) | Electrolyte solvent candidate |

![Mass spectrum at 6.036 minutes](../assets/gc-dec.png)

*The 6.036 min spectrum includes fragment ions at m/z 45 and 29. I used the matches for qualitative identification only.*

<details>
<summary>Sample preparation and instrument photographs</summary>

| SEM sectioning | SEM mounting |
|:---|:---|
| ![SEM sectioning](../assets/sem-cut.jpg) | ![SEM mounting](../assets/sem-mount.jpg) |

## FT–IR pellet preparation

I ground the sample with KBr, pressed it into a pellet and recorded the spectrum.

| Grinding with KBr | Filling the die |
|:---|:---|
| ![Grinding with KBr](../assets/powder.jpg) | ![Filling the die](../assets/mold.jpg) |

| Hand press | Finished pellet |
|:---|:---|
| ![Hand press](../assets/press.jpg) | ![Finished pellet](../assets/pellet.jpg) |

![FT–IR spectrum](../assets/spectrum.jpg)

## XPS and GC–MS sample handling

I mounted solid electrodes for XPS and arranged liquid electrolyte vials in injection order for GC–MS.

| XPS holder | Chamber loading |
|:---|:---|
| ![XPS holder](../assets/holder.jpg) | ![Chamber loading](../assets/xps.jpg) |

| GC–MS vials | Injection sequence |
|:---|:---|
| ![GC–MS vials](../assets/vials.jpg) | ![Injection sequence](../assets/injector.jpg) |


</details>

---

[Projects](../PROJECTS.md) · [Next — MC Technology Co., Ltd.](./mc-technology.md)
