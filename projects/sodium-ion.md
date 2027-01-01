[Profile](../README.md)　/　[Projects](../PROJECTS.md)

# How electrolyte salt composition affects interfacial resistance and thermal behavior in hard carbon

> **Sodium-Ion Batteries · Industry Project** · Jun–Jul 2026

**Team lead** · I designed the experiment, built hard-carbon half-cells, programmed cycling conditions and analyzed impedance and calorimetry data.

## Comparing electrolyte formulations

The interphase formed during initial cycling may influence both sodium-ion transfer and thermal reactions. To examine whether the two responses followed the same trend, I varied the NaPF₆ to NaFSI ratio while keeping the solvent and total amount of salt constant.

| Step | Conditions |
|---|---|
| Electrolyte | EC, PC and DEC at 3∶3∶4 by volume with 3 wt% FEC |
| Salt loading | 5 mmol per 5 mL of mixed solvent |
| Half-cell | Hard-carbon working electrode and sodium metal counter electrode |
| EIS | Compare impedance before and after cycling and fit an equivalent circuit after five cycles at 25 °C |
| DSC | Wash recovered electrodes with DMC and dry before thermal analysis |

## Results

| Sample | NaPF₆ ∶ NaFSI | Film resistance (Ω) | Charge-transfer resistance (Ω) | DSC minimum (°C) |
|---|---:|---:|---:|---:|
| G1 | 10 ∶ 0 | 306.3 | 144.2 | 269 °C |
| G2 | 7 ∶ 3 | 320.5 | 152.5 | **289 °C** |
| G3 | 5 ∶ 5 | 277.1 | 142.5 | 264 °C |
| G4 | 3 ∶ 7 | 229.2 | 119.5 | 255 °C |
| G5 | 0 ∶ 10 | **204.5** | **35.9** | 258 °C |

### Electrochemical impedance spectroscopy

![Nyquist plots and equivalent circuit](../assets/sodium-eis.png)

Compared with NaPF₆ alone, NaFSI alone showed approximately **33% lower film resistance and 75% lower charge-transfer resistance**. The fitted arcs overlapped, so assigning these changes to a particular interphase component would require surface analysis.

### Differential scanning calorimetry

<img src="../assets/sodium-dsc.png" width="530" alt="Vertically offset DSC curves and marked minima">

No distinct exothermic peak appeared at 100–150 °C. I examined the curves up to 400 °C and found broad minima at 255–289 °C. Heat flow rose in the exothermic direction above 300 °C, but the scan did not resolve the full reaction.

The 7∶3 mixture had the highest curve minimum at **289 °C**. This temperature cannot establish exothermic onset or rank cell safety. Interphase decomposition, residual electrolyte and material removed during washing could all affect the curves.

## Follow-up experiment

The initial study included 0%, 50% and 100% state of charge. I would repeat G2 and G5 at matched states of charge while controlling sample mass, washing, drying and heating rate.

*Source: Summer 2026 industry project presentation, pp. 8–9 and 13–19.*

---

[Projects](../PROJECTS.md)　·　[Next — Halide Solid Electrolytes · DFT](../projects/dft.md)
