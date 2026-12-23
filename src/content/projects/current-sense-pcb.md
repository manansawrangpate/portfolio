---
title: Current-sense board for a power supply
summary: A board that lets a DC power supply measure and limit its output current.
dates: September to December 2024
team: Two people, MIE366 Electronics for Robotics
kind: Course project
order: 1
photos:
  - src: ../../assets/projects/current-sense-pcb/supply-running.png
    alt: Hand holding a green power supply board with a small screen reading 4.94 volts, 0.00 amps and 0.00 watts.
    caption: The supply running. The middle reading on the screen is load current, the value this project adds.
    focus: 50% 60%
  - src: ../../assets/projects/current-sense-pcb/board-mounted.png
    alt: Silver current-sense board with a 14-pin LM324N chip, resistors and capacitors, mounted on the back of the green supply board.
    caption: The current-sense board mounted on the back of the supply.
  - src: ../../assets/projects/current-sense-pcb/eagle-layout.png
    alt: Board layout in EAGLE showing the LM324N chip in the centre, a five-pin header at the top and labelled resistors and capacitors around the edge.
    caption: The two-layer layout in EAGLE.
skills: [PCB layout, Circuit simulation, Soldering, Board debugging]
links:
  - label: Firmware, layout and photos on GitHub
    href: https://github.com/manansawrangpate/dc-power-supply-current-sense
---

The course supplied the power supply and its original firmware. I worked on the board that plugs into it: circuit analysis, PCB layout, soldering and testing. I also added current sensing to the firmware.

When the soldered board didn't fully work, every joint still looked fine. I checked one node at a time with a multimeter and found joints that had no connection at all.
