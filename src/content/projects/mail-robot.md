---
title: Mail delivery robot
summary: A robot that follows a line, works out where it is from coloured markers, and delivers to three offices.
dates: November to December 2024, simulation finished May 2026
team: Two people for ROB301. The simulation is my own later extension.
kind: Course project
order: 3
photos:
  - src: ../../assets/projects/mail-robot/turtlebot3-from-above.jpeg
    alt: TurtleBot3 robot seen from above on a speckled floor, with a white arrow marking its forward direction.
    caption: The TurtleBot3 used for the course project.
  - src: ../../assets/projects/mail-robot/simulation-delivery.jpg
    alt: Simulated robot on a black line with coloured floor patches, beside a bar chart in which office 4 has the highest probability.
    caption: The simulation about to deliver. The tallest bar is the robot's best guess of where it is.
  - src: ../../assets/projects/mail-robot/track-map.png
    alt: Loop-shaped map with eleven numbered offices in yellow, green, blue and orange.
    caption: The track, from the course handout.
skills: [Python, ROS 2, Gazebo simulation, Bayesian filtering]
links:
  - label: Code on GitHub
    href: https://github.com/manansawrangpate/Bayesian-Localization-Robot
  - label: Simulation video on YouTube
    href: https://www.youtube.com/watch?v=Y-dlipkhMvs
---

At the final demo the robot didn't work. Line following and localization each ran on their own, but failed together.

I later rebuilt it in ROS 2 and Gazebo, using Claude Code, to learn ROS 2 and find out why. Once the robot had fully ruled out a location, no later reading could bring it back. I set a minimum probability for every location, so a wrong early reading can be corrected.
