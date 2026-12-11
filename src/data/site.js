// Danly Dela Cruz, danlydelacruz@gmail.com
import { FaJava, FaPython, FaHtml5, FaCloud, FaNetworkWired } from 'react-icons/fa'
import { SiArduino, SiCplusplus, SiMysql } from 'react-icons/si'

export const profile = {
  name: 'Danly Dela Cruz',
  firstName: 'Danly',
  role: 'BSIT Student at APC',
  email: 'dcdelacruz@student.apc.edu.ph',
  github: 'https://github.com/theunwrittenleviathan-oss',
  linkedin: 'https://www.linkedin.com/in/danly-dela-cruz-68b620382/',
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'contact', label: 'Contact' },
]

export const skills = [
  { name: 'Java', Icon: FaJava },
  { name: 'Python', Icon: FaPython },
  { name: 'HTML', Icon: FaHtml5 },
  { name: 'Arduino', Icon: SiArduino },
  { name: 'C++', Icon: SiCplusplus },
  { name: 'Cloud Computing', Icon: FaCloud },
  { name: 'MySQL', Icon: SiMysql },
  { name: 'Networking', Icon: FaNetworkWired },
]

// Empty placeholders: entries will be added later
export const projects = []
export const timeline = []
export const hobbies = []
