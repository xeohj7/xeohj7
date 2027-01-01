[Profile](../README.md)　/　[Awards](../AWARDS.md)

# Campus waste collection routes based on bin fill levels

> **Cl In Duck · Silver Award** · 2 Jul 2026

[View architecture on GitHub ↗](https://github.com/xeohj7/ClInDuck)

**Engineering Education Innovation Center Idea Competition** · Cl In Duck

I connected an ultrasonic sensor to an ESP32 and reviewed the filtering logic and route simulation. The team investigated whether fill-level data could reduce visits to empty bins.

## From distance readings to collection routes

A lid or obstruction can briefly shorten the measured distance. We required **three consecutive readings at or above 85% fill** before marking a bin as full.

Our proposed routing model also estimated when each bin would fill based on its current level and rate of change. It selected bins likely to fill during the collection round before calculating the visit order.

![Fill-level prediction and sensor filtering](../assets/logic.png)

## Simulation results

| Metric | Fixed route | Selective collection |
|---|---:|---:|
| Stops | 100 | 24 on average |
| Distance | 8.42 km | 4.11 km |
| Estimated time | 4 hours | 2 hours |

The simulation reduced stops by 76% and distance by 51.2% across 100 simulated locations. Field performance remains unverified.

![Routing dashboard](../assets/dashboard.png)

![Example route](../assets/route.png)

*Source: 2026 Cl In Duck competition presentation.*

## Cl In Duck · Competition poster

[Open original PDF (Korean)](../assets/cl-in-duck-poster.pdf)

[![Cl In Duck · 2026 Inha Idea Competition](../assets/cl-in-duck-poster.jpg)](../assets/cl-in-duck-poster.pdf)

---

[Awards](../AWARDS.md)　·　[Next — COSS Battery Club · Excellence Award](./sbrc.md)
