---
title: Balancing cart that crosses a rope bridge
summary: A two-wheeled cart that shifts a wooden beam to keep its balance, like a tightrope walker.
dates: February to April 2025
team: Four people, MIE438 Embedded Systems
kind: Course project
order: 2
photos:
  - src: ../../assets/projects/balancing-cart/cart-side-view.jpg
    alt: Small black two-wheeled cart on a table, with wires over its frame and a wooden beam mounted across the top.
    caption: The cart from the side, with the balancing beam at the top right.
    focus: 50% 65%
  - src: ../../assets/projects/balancing-cart/cart-from-above.jpg
    alt: The cart seen from above, with a breadboard and loose wires on its frame and a long wooden beam across one side.
    caption: From above, with the full length of the beam.
  - src: ../../assets/projects/balancing-cart/cart-frame-exploded.png
    alt: Exploded CAD view of the cart frame, showing three stacked grey layers.
    caption: "The 3D-printed frame: battery and motors at the bottom, microcontroller in the middle, beam on top."
  - src: ../../assets/projects/balancing-cart/rope-bridge-under-construction.png
    alt: Narrow wooden track with raised edges on a workbench, with screws, clamps and offcuts around it.
    caption: The bridge deck during construction.
skills: [Embedded C++, STM32, Sensors over SPI, Control tuning]
links:
  - label: Video of the cart on YouTube
    href: https://youtube.com/shorts/9KmyEsKY3r4
---

I worked on the motion sensor, the embedded software and the control tuning.

The cart kept falling, and it looked like a tuning problem. The real cause was tilt data arriving 3 to 5 seconds late. I moved that calculation from the microcontroller to the sensor's own processor, which removed the delay.
