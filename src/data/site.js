// Danly Dela Cruz, danlydelacruz@gmail.com
import { FaJava, FaPython, FaHtml5, FaCloud, FaNetworkWired, FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail } from 'react-icons/fi'
import { SiArduino, SiCplusplus, SiMysql } from 'react-icons/si'

export const profile = {
  name: 'Danly Dela Cruz',
  firstName: 'Dan',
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
// Titles are taken from the images; add a short description to any entry to show it on the card
export const hobbies = [
  { id: 'writing', title: 'Writing', description: '', image: 'images/hobbies/writing.jpg', alt: 'Sketch of a hand writing on paper with a pen' },
  { id: 'gaming', title: 'Gaming', description: '', image: 'images/hobbies/gaming.jpg', alt: 'Sketch of a handheld game console' },
  { id: 'working-out', title: 'Working Out', description: '', image: 'images/hobbies/working-out.jpg', alt: 'Sketch of people exercising with dumbbells' },
]

export const about =
  'I am Danly C. Dela Cruz from Asia Pacific College and I work smart, not hard. I aspire to be a competent Cloud expert and I am becoming more proficient with many programming languages and I have experiences in making multiple apps as projects. Additionally, I am a good in making connections and in creative projects as I am in Human Relations for my Org and was taught Visual Graphic Design in High School'

export const contactLinks = [
  { id: 'github', label: 'GitHub', text: 'theunwrittenleviathan-oss', href: profile.github, Icon: FaGithub },
  { id: 'linkedin', label: 'LinkedIn', text: 'Danly Dela Cruz', href: profile.linkedin, Icon: FaLinkedin },
  { id: 'email', label: 'Email', text: profile.email, href: `mailto:${profile.email}`, Icon: FiMail },
]
