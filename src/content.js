// All site text lives in this file. Edit freely; the layout updates on its own.
// Superscript numbers (¹²³⁴⁵⁶⁷) point to the numbered entries in `references` below.

export const site = {
  name: "Tyler Rydell",
  tagline: "NCAS Student Challenge Career Portfolio",
  career: "Career focus: Robotics Engineer (O*NET 17-2199.08)",
  email: "trydell29@gmail.com",
  linkedin: "https://www.linkedin.com/in/tylerrydell",
  github: "https://github.com/trydell29",
  footer: "NASA Community College Aerospace Scholars (NCAS) Student Challenge, 2026–2027",
  resume: "/Tyler_Rydell_Resume.pdf",
  resumeImage: "/images/resume.png",
};

export const summary = {
  photo: { src: "/images/headshot.jpg", alt: "Portrait of Tyler Rydell" },
  paragraphs: [
    "I'm an Engineering Science student at Bergen Community College with a 4.0 GPA and a passion for robotics, automation, and mechanical systems. The NASA career that interests me the most is robotics engineering (O*NET 17-2199.08), a role that researches, designs, develops, and tests robotic applications¹. I have taken a math course every term since starting at Bergen, including summer, and will finish Calculus 3 and Differential Equations in Spring 2027, completing all requirements for an A.S. in Engineering Science.",
    "On a six-person research team, I led the mechanical design of a low-cost prosthetic arm, completed the circuit design, and wrote the firmware using C++ skills from my programming courses, which taught me to apply my programming knowledge to robot control and sensor feedback. Our team placed first out of 42 teams, and we presented the continued research at the Northeast Robotics Colloquium at Princeton University.",
    "The NASA mission directorate that aligns with my future career is the Research and Technology Mission Directorate, which develops and demonstrates new space technology². One mission I would love to be a part of is AstroNav, an onboard autonomous navigation system that lets a spacecraft determine its own position and velocity and control its trajectory without commands from Earth³. I plan to transfer to a four-year university to study Mechanical Engineering or Robotics Engineering in Fall 2027, apply for NASA OSTEM internships⁴, and prepare for postgraduate studies focused on how electromechanical systems interact with the real world.",
  ],
  facts: [
    ["Education", "A.S. Engineering Science, Bergen Community College (May 2027)"],
    ["GPA", "4.0 / 4.0"],
    ["Career focus", "Robotics Engineer, O*NET 17-2199.08"],
    ["Honors", ["Judith K. Winn School of Honors", "Phi Theta Kappa Honor Society", "NASA Community College Aerospace Scholar"]],
  ],
};

// Each skill: name, where it was built, and how it connects to NASA robotics work.
export const skills = [
  {
    name: "Computer-Aided Design (Onshape, Fusion 360)",
    built: "Designed ARMin's 64:1 planetary elbow gearbox, forearm, tendon actuators, and splay joints; iterated client prototypes in Fusion 360 at Flores Engineering.",
    nasa: "Robotics engineers use CAD software to design robotic systems¹.",
  },
  {
    name: "Mechanical Design and Gear Reduction",
    built: "Designed a 64:1 planetary elbow gearbox to compensate for the low efficiency of 3D-printed gears, applying torque and load concepts from Physics.",
    nasa: "Mechanical knowledge is a core requirement for robotics engineers¹.",
  },
  {
    name: "Rapid Prototyping and 3D Printing (FDM and SLA)",
    built: "Manufactured, assembled, tested, and troubleshot prototypes at Flores Engineering; teach CAD, slicing, and 3D printing to students.",
    nasa: "NASA develops and demonstrates new technology through build-and-test cycles².",
  },
  {
    name: "Circuit Design, Soldering, and Power Distribution",
    built: "Completed ARMin's circuit design and moved its actuators onto their own power bus; teach my soldering curriculum to 25+ students.",
    nasa: "Robotics engineers design electromechanical equipment and systems¹.",
  },
  {
    name: "Microcontrollers and C++ Firmware (ESP32)",
    built: "Wrote ARMin's ESP32 C++ firmware using skills from CIS-165 and CIS-265.",
    nasa: "Robotics engineers process sensor data and debug robotics programs¹.",
  },
  {
    name: "Robot Control (Odometry and PID)",
    built: "Wrote our VEX U team's entire C++ codebase using odometry and PID control in our 2025-26 rookie season.",
    nasa: "AstroNav applies the same idea of a vehicle knowing where it is and controlling where it goes³.",
  },
  {
    name: "Engineering Mathematics and Physics",
    built: "Calculus, Linear Algebra, and calculus-based Physics with labs at Bergen.",
    nasa: "Mathematics is a key knowledge area for robotics engineers¹.",
  },
  {
    name: "Technical Communication",
    built: "Gave a 10-minute research talk scored by industry engineers and professors, presented posters at two conferences, and keep our team's engineering notebook.",
    nasa: "Robotics engineers review designs and work in teams that communicate daily¹.",
  },
  {
    name: "Leadership and Teamwork",
    built: "President of Bergen Robotics and the STEAM Academics Association; coordinate subteams and hold them to deadlines.",
    nasa: "Judgment and decision making is a key transferable skill for robotics engineers¹.",
  },
];

// Up to three experiences. `project` adds the CAD figure with numbered callouts.
export const experiences = [
  {
    id: "armin",
    title: "ARMin: Low-Cost Tendon-Driven Prosthetic Arm",
    org: "STEM Research Center, Bergen Community College",
    when: "Oct 2025 – Aug 2026",
    description:
      "I volunteered on a six-person prosthetic arm project that became a paid summer research position. I led the mechanical design, including a 64:1 planetary elbow gearbox I designed to compensate for the low efficiency of 3D-printed gears, and completed the circuit design and wrote the ESP32 C++ firmware. When the servo driver board controlling the arm's actuators burnt out, I found the servos' combined stall current exceeded the board's current capacity, so I soldered the actuators onto their own power bus. Our team placed first out of 42 teams from multiple colleges and universities, and the project continues as BARAA, a benchmark for the mechanical ability of prosthetic and humanoid arms, which we presented at the Northeast Robotics Colloquium 2026 at Princeton University.",
    alignment:
      "Johnson Space Center's Robotic Systems Technology Branch develops robotic hardware and software for flight and ground systems, focusing on areas including dexterity, mobility, and controls⁵, the same challenges ARMin's tendon-driven hand takes on. Designing the elbow gearbox applied the torque and load concepts from my Physics courses, and writing the firmware applied my C++ courses to robot control and sensor feedback. O*NET lists processing sensor data, debugging robotics programs, and building and testing robots as core tasks for robotics engineers¹, and this project gave me experience in all three.",
    image: { src: "/images/ara-full-arm.png", alt: "CAD render of the full ARMin arm, red elbow joint, black forearm and hand", wide: true },
    callouts: [
      { x: 15, y: 62, lx: 24, ly: 128, label: "2-DOF elbow driven by custom 64:1 and 4:1 planetary gearboxes" },
      { x: 66, y: 52, lx: 58, ly: 128, label: "1-DOF servo wrist" },
      { x: 82, y: 43, lx: 74, ly: -28, label: "Direct-drive finger splay servos" },
      { x: 93, y: 18, lx: 98, ly: -28, label: "Tendon-driven fingers" },
    ],
    photos: [
      {
        src: "/images/bergen-poster-competition.jpg",
        alt: "Tyler next to the research poster and the working arm at the Bergen STEM poster competition",
        caption: "First place out of 42 teams, Bergen STEM research poster competition, August 2026",
      },
      {
        src: "/images/nerc-princeton.jpg",
        alt: "Tyler standing next to the BARAA research poster at the Northeast Robotics Colloquium",
        caption: "Presenting BARAA at the Northeast Robotics Colloquium, Princeton University, October 2026",
      },
    ],
  },
  {
    id: "flores",
    title: "Prototype Engineer / Lab Technician",
    org: "Flores Engineering, Kearny, NJ",
    when: "Jul 2026 – Sep 2026",
    description:
      "At Flores Engineering, a product engineering startup that designs and prototypes products for clients, I worked on 8+ internal and client projects. I iterated prototypes in Fusion 360, then manufactured, assembled, tested, and troubleshot them, and sourced hardware for 3+ client projects. When a prototype's screw bosses snapped under the torque of its PCB mounting screws, I thickened their outer diameter and added ribs, learning part design on the job. I also inventoried the entire shop over 4 weeks, built a new organization system, and developed 2 HTML-based internal tools.",
    alignment:
      "The Research and Technology Mission Directorate's Advanced Research and Technology Division develops, demonstrates, and transfers new space technologies², work that depends on the same design, build, and test cycle I ran on every prototype. O*NET lists designing electromechanical equipment and testing electrical, electronic, and mechanical systems as detailed work activities for robotics engineers¹. Fixing failures like the snapped screw bosses taught me to design parts that hold up under real loads, which matters for any hardware NASA builds.",
  },
  {
    id: "vex",
    title: "President, Bergen Robotics (VEX U)",
    org: "Bergen Community College",
    when: "May 2026 – Present",
    description:
      "Last May, my college's robotics program was close to dissolving, and when our mentor and coach nominated me to lead the team, I stepped up. Over the summer, I hosted four robotics workshops for 15+ students, and since I took over, membership has grown from 10 to 30 and our match win rate has increased from 0% to 50%. I lead CAD and prototyping, drive in matches, and keep our engineering notebook, and our robot won Robot Skills Champion at the Coast to Coast VEX U qualifier in November 2026. We are ranked 19th worldwide in VEX U Robot Skills, and three local community colleges adopted the VEX platform after observing our success.",
    alignment:
      "NASA Force lists VIPER lunar rover operations among the mission-critical projects it staffs with early-career engineers⁶, and designing, building, and driving a mobile robot under competition deadlines is a direct starting point for that kind of work. NASA's Next Gen STEM for Careers resources feature student robotics challenges such as the Lunabotics Challenge⁷. Coordinating subteams, setting timelines, and holding them to deadlines prepared me for engineering teams where mechanical, electrical, and software work must come together on schedule.",
  },
];

export const pathway = [
  {
    when: "Completed",
    what: "Calculus 1, Linear Algebra, Physics 1, General Chemistry 1, and C++ Programming 1 and 2 (CIS-165, CIS-265) at Bergen Community College.",
  },
  {
    when: "Fall 2026",
    what: "Calculus 2 and Physics 3 with lab, plus an honors research project building a wireless resonance finder for physics labs.",
  },
  {
    when: "Spring 2027",
    what: "Calculus 3, Differential Equations, and Physics 2, completing all requirements for an A.S. in Engineering Science.",
  },
  {
    when: "Summer 2027",
    what: "Apply for a NASA OSTEM internship (Summer 2027 applications due March 1, 2027)⁴.",
  },
  {
    when: "Fall 2027",
    what: "Transfer to a four-year university to study Mechanical Engineering or Robotics Engineering. Robotics engineering is a Job Zone Four career, and 50% of new hires need a bachelor's degree¹.",
  },
  {
    when: "Skills to build",
    what: "MATLAB, Simulink, and Gazebo for simulation, plus control systems and ROS¹.",
  },
  {
    when: "Long term",
    what: "Graduate school focused on how electromechanical systems interact with the real world, then a career as a NASA robotics engineer, with NASA Force as an early-career entry point⁶.",
  },
];

export const references = [
  { text: "O*NET OnLine. (2026). Robotics Engineers (17-2199.08).", url: "https://www.onetonline.org/link/summary/17-2199.08" },
  { text: "NASA. (n.d.). Research and Technology Mission Directorate.", url: "https://www.nasa.gov/rtmd/" },
  { text: "NASA. (n.d.). AstroNav.", url: "https://www.nasa.gov/mission/astronav/" },
  { text: "NASA. (n.d.). Internship Programs.", url: "https://www.nasa.gov/learning-resources/internship-programs/" },
  { text: "NASA. (n.d.). Robotic Systems Technology Branch (ER4), Johnson Space Center.", url: "https://www.nasa.gov/er/er4" },
  { text: "NASA. (n.d.). NASA Force.", url: "https://www.nasa.gov/careers/nasaforce/" },
  { text: "NASA. (n.d.). Next Gen STEM for Careers.", url: "https://www.nasa.gov/learning-resources/next-gen-stem-for-careers/" },
];
