export const PROFILE_DATA = {
  name: "Nathan Reodica",
  role: "Developer, Digital Artist",
  bio: "A beginner programmer passionate about creating games, websites, and mobile applications.",
  image: require('../assets/images/AvatarPhoto.jpg'),
  email: "nathan_hero_reodica@dlsl.edu.ph",
  socials: [
    { name: 'logo-github', url: 'https://github.com/Nathan-hero' },
    { name: 'logo-linkedin', url: 'https://linkedin.com' },
    { name: 'logo-facebook', url: 'https://www.facebook.com/neo.reodica.5' },
  ]
};

export const SKILLS = ["React Native", "Python", "React", "C++", "Unity", "Godot", "FireAlpaca"];

export const PROJECTS = [
  {
    id: '1',
    title: 'Movie Reservations Website',
    description: 'A fully functional movie reservation website that has admin controls and user controls.',
    image: require('../assets/images/Port1.png'),
  },
  {
    id: '2',
    title: '"Where to find me" website',
    description: 'A simple website designed to showcase social media links and contact information.',
    image: require('../assets/images/Port2.png'),
  },
  {
    id: '3',
    title: 'Cart and Discounts',
    description: 'A simple Python program for handling cart items and applying discounts if present.',
    image: require('../assets/images/Port3.png'),
  },
];

export const theme = {
  light: {
    background: '#FFFFFF',
    text: '#1A1A1A',
    subText: '#666666',
    card: '#F5F5F5',
    primary: '#808080',
    border: '#E0E0E0'
  },
  dark: {
    background: '#121212',
    text: '#FFFFFF',
    subText: '#AAAAAA',
    card: '#1E1E1E',
    primary: '#868686',
    border: '#333333'
  }
};
