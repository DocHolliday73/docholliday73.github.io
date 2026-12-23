import type { Experience } from '../types/experience'

export const experiences: Experience[] = [
  {
    id: 'mcdonalds',
    company: "McDonald's",
    role: 'Crew Member',
    location: 'Guelph, Ontario',
    period: 'October 2025 – December 2026',
    description: [
      'Collaborated with team members to deliver efficient and accurate customer service in a fast-paced environment.',
      'Managed multiple priorities during peak operating hours while maintaining service and quality standards.',
      'Developed interpersonal communication, teamwork and problem-solving skills.',
    ],
    skills: [
      'Teamwork',
      'Communication',
      'Time Management',
      'Customer Service',
    ],
  },
  {
    id: 'fio',
    company: 'FIO Automotive',
    role: 'Robotic Welder Operator / Stamping Inspector',
    location: 'Stratford, Ontario',
    period: 'June 2023 – July 2025',
    description: [
      'Operated Yaskawa and Kawasaki industrial robotic welding systems and automotive stamping equipment.',
      'Monitored production performance, equipment downtime and operational efficiency.',
      'Performed automotive component inspections and supported quality assurance processes.',
      'Supported production changeover activities for the Toyota RAV4.',
      'Applied 5S, Kanban and standardized manufacturing procedures.',
    ],
    skills: [
      'Industrial Robotics',
      'Quality Assurance',
      'Automotive Manufacturing',
      'Lean Manufacturing',
      'Production Monitoring',
    ],
  },
  {
    id: 'formet-production',
    company: 'Formet Industries',
    role: 'Production Worker',
    location: 'St. Thomas, Ontario',
    period: 'March 2023 – June 2023',
    description: [
      'Supported automated automotive body and structure manufacturing operations.',
      'Performed HMI-based troubleshooting and routine equipment maintenance tasks.',
      'Assisted with robotic welding equipment maintenance and weld-defect identification.',
      'Maintained workplace safety and production quality standards.',
    ],
    skills: [
      'HMI',
      'Robotic Welding',
      'Troubleshooting',
      'Quality Control',
    ],
  },
  {
    id: 'mycionics',
    company: 'Mycionics',
    role: 'Robot Operator',
    location: 'Putnam, Ontario',
    period: 'September 2022 – December 2022',
    description: [
      'Operated automated robotic harvesting and packaging systems.',
      'Assisted with robotic equipment maintenance and troubleshooting.',
      'Supported electrical circuit assembly and electromechanical system operations.',
    ],
    skills: [
      'Robotics',
      'Automation',
      'Electrical Systems',
      'Equipment Maintenance',
    ],
  },
  {
    id: 'formet-materials',
    company: 'Formet Industries',
    role: 'Materials Handler',
    location: 'St. Thomas, Ontario',
    period: 'May 2022 – August 2022',
    description: [
      'Supported automotive manufacturing through material replenishment and inventory tracking.',
      'Coordinated material availability to support continuous production-line operations.',
    ],
    skills: [
      'Inventory Management',
      'Material Handling',
      'Manufacturing Operations',
    ],
  },
]
export const independentITExperience = {
  title: 'Computer Hardware & IT Support',

  description: [
    'Assembled and disassembled desktop and laptop computers, including hardware installation and component replacement.',
    'Performed RAM, SSD and HDD upgrades, hardware diagnostics and systematic fault isolation.',
    'Installed and configured Windows and Linux operating systems and diagnosed software and operating system issues.',
    'Configured routers, network printers and peripheral equipment, and troubleshot Wi-Fi and Ethernet connectivity.',
    'Installed and configured Microsoft Office applications and set up Android and iOS devices.',
  ],

  skills: [
    'PC Assembly',
    'Hardware Installation',
    'Component Replacement',
    'RAM & Storage Upgrades',
    'Windows',
    'Linux',
    'Hardware Diagnostics',
    'Network Troubleshooting',
    'Printer Configuration',
    'Microsoft Office',
    'Android',
    'iOS',
    'Technical Support',
  ],
}