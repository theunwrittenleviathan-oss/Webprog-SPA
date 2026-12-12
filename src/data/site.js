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
// category: used by the filter chips; live: add a URL later to show a "Live site" button
export const projects = [
  {
    id: 'flutter-by-danly',
    title: 'Flutter By Danly',
    category: 'Mobile',
    course: 'Mobile Programming (MobProg)',
    description: 'My Flutter activities for Mobile Programming, collected in one app with a drawer menu.',
    details:
      'A Flutter app I use for my Mobile Programming (MobProg) activities. The drawer menu opens examples of Flutter buttons (flat, raised, floating, drop down, icon, InkWell, pop-up menu and outline) and activity screens such as Rows and Columns.',
    tags: ['Flutter', 'Dart'],
    image: 'images/projects/flutter-by-danly.jpg',
    alt: 'Flutter app drawer menu listing button examples and the Rows and Columns activity',
    github: 'https://github.com/theunwrittenleviathan-oss/Flutter-By-Danly',
    live: '',
  },
  {
    id: 'my-portfolio',
    title: 'My Portfolio',
    category: 'Web',
    course: 'Web Programming (WebProg)',
    description: 'This portfolio: my Web Programming midterm, built as a single page application.',
    details:
      'My personal developer portfolio, built with React, Vite and Tailwind CSS as the Web Programming midterm project. It has a persistent dark and light mode, a responsive navbar, and a project filter, search and details view.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    image: 'images/projects/my-portfolio.jpg',
    alt: 'This portfolio on a phone, showing the hero with the sun and clouds in light mode',
    github: 'https://github.com/theunwrittenleviathan-oss/Webprog-SPA',
    live: '',
  },
  {
    id: 'bakebox',
    title: 'Bakebox',
    category: 'Web',
    course: 'Web Programming (WebProg)',
    description: 'My USERDES bakery project, Bakebox, rebuilt in React.',
    details:
      'A take-home activity for Web Programming: rebuilding my USERDES project, the Bakebox bakery website, in React with Vite and Tailwind CSS, using components, props, .map() and useState.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    image: 'images/projects/bakebox.jpg',
    alt: 'Bakebox online ordering page on a phone with a bakery photo and an Order Now bar',
    github: 'https://github.com/theunwrittenleviathan-oss/Activity-6-WebProg',
    live: '',
  },
]
// Titles are taken from the images; add a short description to any entry to show it on the card
export const hobbies = [
  { id: 'writing', title: 'Writing', description: 'I write sometimes when I get inspired after reading a manhwa or a novel or something similar and want to express these cool ideas I have in my head.', image: 'images/hobbies/writing.jpg', alt: 'Sketch of a hand writing on paper with a pen' },
  { id: 'gaming', title: 'Gaming', description: 'Rather basic but Games are so much fun even simple ones like puzzle games, I always enjoy them. Sometimes I edit and make mods and sometimes I play all day with fighting games.', image: 'images/hobbies/gaming.jpg', alt: 'Sketch of a handheld game console' },
  { id: 'working-out', title: 'Working Out', description: 'Its somewhat of a habit now tbh. I just wanted to do something healthy for my body and eventually I do it every other day if it isnt too busy. Sometimes I just walk, do some light exercise and stretches but I practically do smth everyday', image: 'images/hobbies/working-out.jpg', alt: 'Sketch of people exercising with dumbbells' },
]

export const about =
  'I am Danly C. Dela Cruz from Asia Pacific College and I work smart, not hard. I aspire to be a competent Cloud expert and I am becoming more proficient with many programming languages and I have experiences in making multiple apps as projects. Additionally, I am a good in making connections and in creative projects as I am in Human Relations for my Org and was taught Visual Graphic Design in High School'

export const contactLinks = [
  { id: 'github', label: 'GitHub', text: 'theunwrittenleviathan-oss', href: profile.github, Icon: FaGithub },
  { id: 'linkedin', label: 'LinkedIn', text: 'Danly Dela Cruz', href: profile.linkedin, Icon: FaLinkedin },
  { id: 'email', label: 'Email', text: profile.email, href: `mailto:${profile.email}`, Icon: FiMail },
]
