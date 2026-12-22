// Project content. Images live in public/projects/ and are referenced
// relative to /public, e.g. 'projects/robot-front.jpg'. Remote URLs also work.
// In an overview, [Label] turns into a link when Label matches one of the
// project's links.

export interface ProjectImage {
  src: string;
  caption?: string;
}

/** A headline number shown on the card, e.g. { value: '>95%', label: 'less manual review' }. Only use verified figures. */
export interface ProjectResult {
  value: string;
  label: string;
}

export interface ProjectDetails {
  overview: string;
  images: ProjectImage[];
  links: { label: string; href: string }[];
}

export interface Project {
  slug: string;
  title: string;
  context: string; // course or setting, shown above the title
  date: string;
  tools: string[];
  description: string;
  results?: ProjectResult[];
  github?: string;
  report?: string;
  details: ProjectDetails;
}

export const PROJECTS: Project[] = [
  {
    slug: 'cnc-machine-monitoring',
    title: 'CNC Machine Monitoring & HIL Test Rig',
    context: 'Durabuilt Windows & Doors · Innovation Center',
    date: 'Nov – Dec 2026',
    tools: ['Arduino Opta', 'C++', 'MQTT', 'Ethernet', 'Solid-state relays', 'Schematics', 'ESP32 PLC', 'Hardware-in-the-loop', 'OTA updates'],
    results: [
      { value: '3', label: 'CNC machines with monitoring firmware written and tested' },
      { value: '5', label: 'scripted HIL tests run against the unmodified production firmware' },
    ],
    description:
      'Read-only data acquisition that reports each CNC machine\'s state and part count over MQTT for OEE tracking, built from the machine\'s own electrical signals. I did the schematics, signal isolation, panel wiring, networking and firmware, then built a hardware-in-the-loop rig so new firmware is proven on the bench before it reaches the plant floor.',
    details: {
      overview:
`The plant wanted to know, for every CNC machine, how many parts it produced and how much of the shift it was actually running. The constraint was that the monitor had to read the machine's own electrical signals without ever being able to affect the machine.

I started with a CNC saw. From its electrical drawings I traced the three signals the monitor needed, then drafted the data acquisition schematic. Solid-state relays isolate each signal, and the monitor's supply is kept separate from the machine's 0 V, so the monitor can only listen. I wired it into the panel with a maintenance switch and indicator lamp.

The firmware runs in C++ on an Arduino Opta as a prioritized state machine. Inputs are debounced, and the counting logic only counts genuine production cycles, excluding anything that overlaps maintenance. The Opta sits on plant Ethernet and publishes state, counts and online/offline status over MQTT, and it accepts over-the-air updates that reject images built for a different controller.

I then extended the same approach to two more CNC machines. Their firmware, state machines and counting logic are written and tested, ready for deployment.

To test firmware without tying up a production machine, I built a hardware-in-the-loop rig. An ESP32-based PLC plays the part of the saw, driving the Opta's inputs through solid-state relays and checking every MQTT message for content, order and timing. It tests the unmodified production firmware, so the build that passes is the build that ships, and each release is locked to a SHA-256 hash. Five scripted tests cover a wiring check, a production run, hold timers and counting, glitch rejection with power loss, and maintenance handling. The rig also starts with its outputs below the relays' switching voltage, so a crash can't leave an input energized.

The biggest lesson was treating a monitoring box as safety-relevant equipment: read-only by design, isolated electrically, and tested against the exact binary that gets deployed.`,
      images: [
        { src: 'projects/cnc-monitoring-diagram.svg', caption: 'Signal path, illustrative: machine signals, SSR isolation, Opta, MQTT, with the HIL rig standing in for the machine' },
      ],
      links: [],
    },
  },
  {
    slug: 'dynamic-stability-cart',
    title: 'Dynamic Stability Cart',
    context: 'MIE438 · Team of 4',
    date: 'Feb – Apr 2025',
    tools: ['STM32', 'C++', 'ICM-20948 IMU', 'SPI', 'PI Control', 'Sensor Fusion', 'Fusion 360', '3D Printing'],
    report: 'https://drive.google.com/file/d/1eHVN0l3nveRTs42LLFuMdob11xppMMwQ/view',
    results: [
      { value: '3–5 s', label: 'orientation lag removed by moving sensor fusion onto the IMU' },
      { value: 'Kp 1.5 · Ki 0.02', label: 'final PI gains, after the D term drove oscillation' },
    ],
    description:
      'A two-wheeled robot that crosses a flexible rope bridge the way a tightrope walker does, using a mounted beam that shifts dynamically left and right to adjust its center of gravity and stay balanced. An STM32 PI controller reads IMU orientation to drive the beam servo, with quaternion fusion moved onto the IMU\'s onboard DMP to remove a 3–5 second orientation lag.',
    details: {
      overview:
`This project was a final project for MIE438: Embedded Systems, built with a team of four. The goal was to cross a flexible rope bridge without flipping over. The design was inspired by tightrope walkers, who carry a long pole and shift it side to side to lower their effective center of gravity and maintain balance. This was translated onto a two-wheeled cart using a mounted beam that shifts left and right in real time, serving the same function as a tightrope walker's pole. I was responsible for the IMU communications, embedded systems integration, and control tuning within the team.

One challenge during this project was the initial weight and asymmetry of the chassis. The first version was a compact, mostly enclosed 3D-printed shell that ended up heavier than necessary, with the battery and STM32 positioned high in the structure. This raised the center of mass and worked against the balancing beam rather than supporting it. In response, the team developed a second version that opened up the structure, removed unnecessary walls, and stacked components by weight from bottom to top: battery, then microcontroller, then beam. Asymmetry of even a few millimeters in the print introduced a lean bias that prevented the PID controller from converging, so the final layout was built around strict centerline symmetry.

With the mechanical design addressed, another issue was orientation computation. The initial firmware used a Madgwick filter on the STM32 to fuse raw accelerometer, gyroscope, and magnetometer data into a pitch estimate. This introduced a multi-second lag between the cart tilting and the controller registering the change, causing the cart to lose balance before a correction could be applied. The fix was to offload sensor fusion to the ICM-20948 IMU's onboard Digital Motion Processor, which performs quaternion-based fusion in hardware and outputs orientation data directly over SPI. Accessing the DMP through the SparkFun library, rather than fusing raw sensor data on the microcontroller, reduced control loop latency enough for corrections to arrive before a tilt became a fall.

Control tuning followed a similar pattern. The initial controller used full PID for the balancing servo, but on the rail the derivative term amplified noise from the compliant rope bridge and the cart's own wheel motion, introducing jitter into the pitch signal. This caused the beam to overcorrect and oscillate with increasing amplitude instead of settling. Removing the derivative term and running P and I alone eliminated the oscillation. Integral windup was a concern during design, but traversal time was short enough that error accumulation never became significant.

Testing difficulty was controlled through the rail's string anchor points. The two supporting frames were connected with tensioned string, and moving the anchor points from two spread-out positions to a single fixed point per side reduced the rail's stability margin, collapsing the bridge's balance point onto a single line instead of a stable region. With a symmetric chassis, DMP-based orientation sensing, and a tuned PI controller, the team demonstrated the cart crossing the suspended bridge autonomously.

My biggest learning across this project was that control-level problems often originated at a different layer of the system. Mechanical symmetry was a precondition for PID convergence, and the orientation lag was a sensor fusion problem rather than a control tuning problem. Addressing the underlying layer directly resolved issues that iterative controller tuning alone could not.`,
      images: [
        { src: 'projects/cart-build-photo.jpg', caption: 'The built cart, top-down, with its balancing beam' },
        { src: 'projects/cart-overview.png', caption: 'Overview of the Dynamic Stability Cart' },
        { src: 'projects/cart-top-view.png', caption: 'Top View of Cart with Balancing Beam' },
        { src: 'projects/cart-rail-bridge.png', caption: 'L-Rail Bridge the Cart Had to Cross' },
        { src: 'projects/cart-system-diagram.png', caption: 'System Diagram (STM32 & connections)' },
        { src: 'projects/cart-deconstructed.png', caption: 'Deconstructed View of Cart' },
        { src: 'projects/cart-side-view.png', caption: 'Side View of Cart with Balancing Beam' },
      ],
      links: [
        { label: 'Cart Overview', href: 'https://youtube.com/shorts/9KmyEsKY3r4' },
        { label: 'Demo Videos', href: 'https://drive.google.com/drive/folders/1WdUrfUVB392MwbkiYOgDXzXlVdmxJXj8' },
        { label: 'Final Report', href: 'https://drive.google.com/file/d/1eHVN0l3nveRTs42LLFuMdob11xppMMwQ/view' },
      ],
    },
  },
  {
    slug: 'current-sensing-pcb',
    title: 'Current Sensing PCB',
    context: 'MIE366 · Team of 2',
    date: 'Sep – Dec 2024',
    tools: ['Eagle PCB', 'PSpice', 'STM32', 'Circuit Design', 'Low Pass Filter', 'C'],
    description:
      'Designed and built a current sensing system for an adjustable DC power supply. Simulated the circuit in PSpice, then laid out a custom 2-layer PCB in EAGLE and integrated it with an STM32 and LCD display for real-time current readout and system verification.',
    results: [
      { value: 'R² 0.999', label: 'current-reading linearity, 0–3.5 A' },
      { value: '0–3.5 A', label: 'load current mapped onto a 0.25–3.3 V ADC input' },
    ],
    github: 'https://github.com/manansawrangpate/dc-power-supply-current-sense',
    details: {
      overview:
`This project was part of MIE366: Electronics for Robotics, completed in a group of two. The aim was to develop a robust current sensing system for an adjustable DC power supply. More specifically, the goal was to design a sense circuit that could accurately map 0 to 3.5 A into a voltage range the STM32's ADC could read, without that signal being corrupted by the switching noise the supply's own regulator generates on every cycle.

One challenge was getting the analog front end right. The design used a low-side shunt resistor paired with a non-inverting summing amplifier topology, with an op-amp buffer offset stage shifting the shunt differential voltage into the STM32G051 ADC's 0.25 to 3.3 V input window. The 0.25 V floor kept the signal clear of ground noise at the low end, and the 3.3 V ceiling left headroom before clipping. Landing on the correct gain and offset biasing took several PSpice iterations before the schematic was stable enough to move to layout.

Another challenge was switching noise. The regulator generates harmonic content above 5 kHz that, if it reached the ADC, caused aliasing and false current readings. To resolve this, the sensing circuit was paired with a third-order low-pass filter that knocks down content around the switching frequency before the ADC samples it. Choosing a 3rd order filter over a simpler 1st or 2nd order design was a deliberate tradeoff: the steeper roll-off was needed to achieve sufficient attenuation within a tight frequency band around the switching fundamental, given how close the signal band sat to the noise source.

From there, the schematic was translated into a 2-layer PCB in EAGLE and sent off for manufacture.

Once the physical PCB arrived, I tested it node by node, which surfaced its own set of manufacturing issues, before integrating it with the larger power supply system. Some components appeared correctly soldered and passed visual inspection but showed no continuity when checked with a multimeter. Debugging these issues was difficult, and required node-by-node analysis to isolate component-specific faults rather than relying on a single system-level test.

The final product is a functioning current sensing system built around STM32G051 calibration firmware that maps ADC readings to load current through a lookup table, achieving R² = 0.999 linearity across the full 0 to 3.5 A range. A rotary encoder sets the target output, and an LCD displays real-time voltage and current. I used an oscilloscope to compare the built circuit's response against the PSpice design.

The biggest learning from this project was the sheer difference between physical hardware and simulation. Once the PCB came back from manufacturing, small issues surfaced constantly, and resolving them required extensive, precise, step-by-step debugging to narrow down root causes. That debugging methodology is what I carry forward into every project since.`,
      images: [
        { src: 'projects/pcb-lcd-active.png', caption: 'Soldered PCB with the LCD display running' },
        { src: 'projects/pcb-eagle-layout.png', caption: 'PCB layout in EAGLE' },
        { src: 'projects/pcb-integrated.png', caption: 'PCB integrated with the STM32-based power supply' },
      ],
      links: [],
    },
  },
  {
    slug: 'mail-delivery-robot',
    title: 'Autonomous Mail Delivery Robot',
    context: 'ROB301 · Team of 2',
    date: 'Nov – Dec 2024',
    tools: ['ROS1', 'ROS2', 'Python', 'Gazebo Harmonic', 'TurtleBot3 Waffle Pi', 'Perception', 'Bayesian Filter'],
    description:
      'Developed a Bayesian localization system enabling a TurtleBot3 Waffle Pi to autonomously navigate a closed-loop office map and deliver mail to target locations. The robot combines coloured-marker observations with its expected motion to work out which office it is passing. Built on a physical TurtleBot3 with a teammate, then extended on my own to ROS2 Jazzy and Gazebo Harmonic.',
    results: [
      { value: '12', label: 'offices told apart with only 4 marker colours' },
      { value: '8', label: 'consecutive confident frames required before deliveries start' },
    ],
    github: 'https://github.com/manansawrangpate/Bayesian-Localization-Robot/tree/main',
    details: {
      overview:
`This project initially began as a final course project in a group of two for ROB301: Introduction to Robotics. I later extended the initial software to ROS2 and tested it via simulation on Gazebo Harmonic. The goal was to design a fully autonomous mail delivery system: a robot that follows a line, figures out where it is using only onboard sensing, and delivers mail to a set of target offices without ever being told its starting location.

The track consisted of a closed loop of black tape with coloured paper markers scattered at fixed but arbitrary points along the track. Each marker corresponded to one of 12 numbered offices, but only four distinct colors were available, so color alone was never enough to tell offices apart (see map above). The robot started at an unknown office and was given a random set of targets to visit. It had to follow the line, localize itself using what it could see, and stop to perform a delivery action at each correct target, all without any external positioning system.

The core of the navigation stack is a discrete Bayesian localization filter developed in Python using rospy, which maintains a probability distribution over which office the robot is currently near. At every timestep it runs two steps: a predict step that updates the belief distribution using odometry, accounting for how far the robot has moved along the track; and an update step that corrects that belief using a measurement model, comparing the camera's observed RGB values against the expected color signature for each hypothesis.

One of the harder bugs came from how belief was propagated. In a standard Bayesian update, the posterior for each state is proportional to its prior belief multiplied by the likelihood of the new measurement. The problem is that this is a multiplication: if any state's belief ever reaches exactly 0.0, no future measurement can rescue it. Say office A sits at 0.4 belief and office B has dropped to 0.0. If the camera reading strongly favors B - likelihood(A) = 0.1 and likelihood(B) = 0.9 - the unnormalized results are A: 0.04 and B: 0.0. Office B stays at zero, even though it was the far more likely explanation. Once a hypothesis hit zero, it was permanently eliminated regardless of any future evidence.

The fix was to enforce a small floor on every state after each update: belief(x) = max(belief(x), 0.01). This guarantees no hypothesis can ever be driven to exactly zero, so every office remains recoverable if future measurements point back to it.

The line-following controller itself was a PID loop, tuned until it stayed robust across sharp curves and varying track geometry. The harder part was combining that with reliable color classification. Once the robot needed to distinguish between four marker colors accurately while still moving smoothly, small perception errors started feeding directly into the localization filter, which is what made the belief-flooring fix necessary in the first place.

A second bug came from the camera seeing the same marker across many frames, which could advance the belief more than once for a single office. I suspended the predict step while the robot travelled along a corridor and advanced the state exactly once on entering a marker. The in-class demonstration also exposed intermittent connectivity between the robot and the remote computer, and problems integrating modules that each worked on their own, which is a big part of why I kept developing the system afterwards.

I later ported the software to ROS2 and rebuilt the environment in Gazebo Harmonic to continue iterating in simulation. The simulated camera renders colours differently from the real sensor, so I recalibrated the classification thresholds for the Ogre2 renderer while keeping the same 12-state map and filter. This surfaced a new problem: early on, the robot's belief distribution stayed too ambiguous to act on confidently until it had physically traversed the entire loop at least once. The fix was to split each delivery run into two phases. In the first phase, the robot traverses the track and lets its belief distribution converge after a full loop. Only in the second phase, after eight consecutive confident frames, does it act on that belief and navigate to each target office to complete deliveries. [Demo Video]`,
      images: [
        { src: 'projects/mail-robot-turtlebot.jpg', caption: 'TurtleBot3 Waffle Pi' },
        { src: 'projects/mail-robot-track-map.png', caption: '12-State Office Navigation Map' },
      ],
      links: [
        { label: 'Demo Video', href: 'https://www.youtube.com/watch?v=Y-dlipkhMvs&t=11s' },
        { label: 'Final Report', href: 'https://github.com/manansawrangpate/Bayesian-Localization-Robot/blob/main/docs/final_report.pdf' },
      ],
    },
  },
  {
    slug: 'wind-turbine-aerodynamics',
    title: 'Wind Turbine Aerodynamic Optimization',
    context: 'UTWind · Aerodynamics Lead',
    date: 'Sep 2023 – Jun 2025',
    tools: ['ANSYS Fluent', 'ANSYS Discovery', 'CFD', 'Meshing', 'BEM Theory', 'Aerodynamics'],
    results: [
      { value: '0.447', label: 'power coefficient at a tip-speed ratio of ~4' },
      { value: '70%', label: 'less CFD analysis time per iteration' },
      { value: '1st', label: 'Best Overall at ISWTC 2024' },
    ],
    description:
      'Led rotor aerodynamic design and validation for the University of Toronto wind turbine team. I built a 2D CFD framework and meshing strategy in ANSYS Fluent that cut analysis time by 70%, and used pathline and pressure-gradient studies to tackle tip-vortex losses and guide the final 30° blade configuration.',
    details: {
      overview:
`As Aerodynamics Lead on UTWind, the University of Toronto's wind turbine design team, I was responsible for the rotor's aerodynamic design and validation, and for leading a sub-team of 10 members.

The first problem was turnaround time. Every blade change needed a fresh CFD run, and the setup was slow and inconsistent between members. I developed a 2D CFD framework and meshing strategy in ANSYS Fluent that cut analysis time by 70%, and documented it so later iterations, and later team members, could reuse it instead of starting over.

With faster iterations, the focus moved to the blade itself. Fluent pathline and pressure-gradient analyses showed tip-vortex losses eating into performance, so I optimized the blade aerodynamics and tip geometry to reduce them. That improved the lift-to-drag efficiency and guided the final 30° blade configuration.

To check the results were real and not an artifact of the simulation, I correlated the CFD results against blade element momentum (BEM) theory across operating regimes. The final design reached a power coefficient (Cp) of 0.447 at a tip-speed ratio of about 4, and the turbine took Best Overall (1st place) at the 2024 International Small Wind Turbine Competition.

Alongside the design work, I standardized the team's workflows, wrote training material, and ran guided workshops on Fluent meshing and analysis for new members. I also started vertical-axis blade studies to widen the team's design space for future years.`,
      images: [
        { src: 'projects/utwind-turbine-iswtc-2024.png', caption: 'The final turbine at ISWTC 2024, Best Overall (1st place)' },
        { src: 'projects/utwind-cfd-mesh.png', caption: 'Inner-domain CFD mesh around the blade profile' },
      ],
      links: [],
    },
  },
];
