export interface Role {
  company: string;
  url?: string;
  logo: string;
  accent: string;
  team?: string;
  role: string;
  date: string;
  duration: string;
  location?: string;
  current?: boolean;
  upcoming?: boolean;
  summary: string;
  highlights?: string[];
  tech?: string[];
}

const favicon = (domain: string) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;

export const EXPERIENCE: Role[] = [
  {
    company: 'Tesla',
    url: 'https://www.tesla.com/',
    logo: favicon('tesla.com'),
    accent: '#f48771',
    team: 'Electrical Test & Automation',
    role: 'Failure Analysis Intern',
    date: 'Jan 2027 – Apr 2027',
    duration: '4 mo',
    location: 'California',
    upcoming: true,
    summary:
      'Incoming. Failure analysis on low-voltage electronics for Tesla’s Autopilot computers.',
  },
  {
    company: 'Durabuilt Windows & Doors',
    url: 'https://www.durabuiltwindows.com/',
    logo: favicon('durabuiltwindows.com'),
    accent: '#4fc3f7',
    team: 'Mechatronics & Electrical',
    role: 'Engineering Co-op',
    date: 'Nov 2026 – Dec 2026',
    duration: '2 mo',
    location: 'Edmonton, AB',
    summary:
      'Built machine-monitoring and data-acquisition systems for a window and door manufacturing plant, from schematics and wiring through firmware and test rigs.',
    highlights: [
      'Wrote state-machine firmware for an Arduino Opta PLC that monitors a production machine: machine-state tracking, part counting, MQTT telemetry into a Telegraf + InfluxDB stack, over-the-air updates over Ethernet, and a maintenance switch and indicator light.',
      'Built an ESP32 hardware-in-the-loop tester that simulates the machine’s I/O, so monitor firmware is validated on the bench before it reaches the line.',
      'Designed data acquisition for three CNC machines: drafted schematics and wiring, isolated machine signals with solid-state relays, planned the Ethernet network and IP assignment, and wrote and tested the firmware, now ready for deployment.',
      'Built a barcode-scanner integration proof of concept (C# with the vendor SDK on Windows, C++ on Linux), taking it from a single test unit to a 3-scanner pilot and then 20 scanners, as the basis for a plant-wide rollout.',
      'Designed and installed 3D-printed SolidWorks mounting adapters for a robot cell built into a confined space, and wired its relay-switched vacuum solenoid.',
    ],
    tech: ['Arduino Opta', 'ESP32', 'C/C++', 'C#', 'MQTT', 'InfluxDB', 'Telegraf', 'Solid-state relays', 'Schematics', 'Ethernet', 'SolidWorks'],
  },
  {
    company: 'Hedgehog Technologies',
    url: 'https://hedgehogtech.com/',
    logo: favicon('hedgehogtech.com'),
    accent: '#6aaee8',
    team: 'Motor Control R&D',
    role: 'Electrical Engineering Intern',
    date: 'May 2026 – Oct 2026',
    duration: '6 mo',
    location: 'Burnaby, BC',
    summary:
      'Hardware validation, board bring-up and bare-metal firmware for 3-phase motor controllers.',
    highlights: [
      'Brought up, debugged and reworked 10+ PCBAs with the engineering team, probing with oscilloscope and multimeter, tracing faults through Altium schematics and documenting root causes to prevent recurrence.',
      'Built a hardware validation procedure for a 3-phase motor-drive inverter, post-processing switching waveforms in Python to characterize switching behaviour and losses.',
      'Wrote embedded C firmware for a virtual EEPROM on the NXP S32K144, which let the team remove a part from the board’s BOM.',
      'Implemented a non-blocking SPI accelerometer driver for motor vibration monitoring, enabling early detection of motor failures.',
      'Extended CAN and Modbus support from 2 to 60+ motor-control parameters and linked them to the tuning GUI, removing the recompile-and-reflash cycle and cutting each tuning iteration from 2 minutes to under 10 seconds.',
    ],
    tech: ['Embedded C', 'NXP S32K144', 'FOC', 'CAN', 'Modbus', 'SPI', 'Altium', 'Oscilloscope', 'Python'],
  },
  {
    company: 'York Region',
    url: 'https://www.york.ca/',
    logo: favicon('york.ca'),
    accent: '#4ec9b0',
    team: 'Process Optimization & Analytics',
    role: 'Process Engineering Intern',
    date: 'May 2025 – Apr 2026',
    duration: '12 mo',
    location: 'Newmarket, ON',
    summary:
      'Data and modelling work for wastewater operations: automated log triage, tank volume models and design analysis.',
    highlights: [
      'Built a Python ML classifier (keyword filter + TF-IDF / Complement Naive Bayes) to triage 4,000–5,000 operator logs a month against a zero-miss safety requirement: 100% recall across 97 real issues and 55% less manual review.',
      'Derived geometric volume models for septage tanks from structural drawings, with a linearized form suitable for SCADA, giving live KPIs to ±0.1 m³.',
      'Built Python and Excel models from indirect operational data to inform equalization tank sizing, saving $18K a year.',
      'Automated compliance graphs and tables with Python, cutting reporting time by 30%.',
    ],
    tech: ['Python', 'scikit-learn', 'Excel', 'SCADA data'],
  },
  {
    company: 'UTWind (University of Toronto Wind Turbine Team)',
    // TODO(Manan): add the team's website URL and logo.
    logo: '',
    accent: '#c586c0',
    role: 'Aerodynamics Lead',
    team: 'Design team',
    date: 'Sep 2023 – Jun 2025',
    duration: '1 yr 10 mo',
    location: 'Toronto, ON',
    summary:
      'Led a 10-member aerodynamics sub-team running iterative CFD optimization of turbine blade profiles in ANSYS Fluent and Discovery, which guided the design that took Best Overall (1st place) at the 2024 International Small Wind Turbine Competition. See the wind turbine project for the full write-up.',
    tech: ['ANSYS Fluent', 'ANSYS Discovery', 'CFD'],
  },
  {
    company: 'Workplace Safety and Insurance Board',
    url: 'https://www.wsib.ca/en',
    logo: favicon('wsib.ca'),
    accent: '#8b93a1',
    team: 'Customer Care',
    role: 'Customer Service Representative',
    date: 'May 2024 – Aug 2024',
    duration: '4 mo',
    location: 'Toronto, ON',
    summary:
      'Handled inquiries from injured workers and employers on payments, healthcare and policy, including escalations and crisis calls, with a 90%+ resolution rate.',
  },
];
