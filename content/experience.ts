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
    team: 'Innovation Center · Mechatronics & Electrical',
    role: 'Engineering Co-op',
    date: 'Nov 2026 – Dec 2026',
    duration: '2 mo',
    location: 'Edmonton, AB',
    summary:
      'Built machine monitoring, test and automation hardware with the Continuous Improvement team at a window and door plant, from electrical schematics and panel wiring to firmware, test rigs and robot-cell tooling. See the CNC monitoring project for the full write-up.',
    highlights: [
      'Designed, wired and programmed an Arduino Opta data acquisition system for a CNC saw, reporting machine state and part counts over Ethernet/MQTT for OEE tracking.',
      'Drafted electrical schematics and isolated 3 machine signals with solid-state relays, keeping the monitor read-only and electrically separate from the machine.',
      'Developed and tested C++ monitoring firmware for 2 more CNC machines, ready for deployment.',
      'Built an ESP32 PLC hardware-in-the-loop rig with 5 scripted tests that check unmodified production firmware for message content, order and timing.',
      'Redesigned and installed a 3D-printed SolidWorks adapter for an industrial robot arm, cutting block volume 82% to fit a confined cell.',
      'Developed barcode logging software in C# and C++, scaling a proof of concept from 1 to 20 scanners.',
      'Developed Grafana maintenance downtime dashboards for 3 production machines.',
    ],
    tech: ['Arduino Opta', 'ESP32 PLC', 'C++', 'C#', 'MQTT', 'Ethernet', 'Solid-state relays', 'Schematics', 'Hardware-in-the-loop', 'SolidWorks', 'Grafana'],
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
      'Implemented a non-blocking SPI accelerometer driver for motor vibration monitoring, giving the controller a new signal for abnormal vibration without disturbing its motor-control timing.',
      'Extended CAN and Modbus support from 2 to 60+ motor-control parameters and linked them to the tuning GUI, removing the rebuild-and-reflash cycle and cutting each tuning change from about 2 minutes to about 10 seconds.',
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
      'Built a Python machine-learning classifier (keyword filter + TF-IDF / Complement Naive Bayes) to prioritize operator log entries for review. On the evaluation set it flagged all 97 known issues while cutting the entries needing manual review by 55%.',
      'Derived the level-to-volume relationship for septage tanks from structural drawings and documented a linear approximation for the PLC/SCADA system, agreeing within ±0.1 m³.',
      'Estimated pump duty cycles from indirect operating data in Excel to evaluate equalization tank sizing and the cost of flushing operations.',
      'Drafted chemical dosing schematics in Bluebeam for iron and manganese removal, and checked P&IDs against installed piping, updating as-built drawings in Visio.',
      'Prepared monthly regional reports on compliance data, operating trends and issues raised by operators.',
    ],
    tech: ['Python', 'scikit-learn', 'Excel', 'Bluebeam', 'Visio', 'SCADA data'],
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
      'Handled inquiries about payments, health care and related service issues, often in sensitive conversations: working out what each caller needed, finding the right action and explaining the next step clearly.',
  },
];
