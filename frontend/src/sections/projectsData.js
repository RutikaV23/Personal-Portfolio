import biomedicalWasteImage from '../assets/biomedical-waste-management.png'
import stockInventoryImage from '../assets/stock-inventory-dashboard.png'
import citrusDiseaseImage from '../assets/citrus-disease-identification.png'
import shoppingImage from '../assets/shopping-application.png'

const projects = [
  {
    id: 'biomedical-waste',
    title: 'Biomedical Waste Management System',
    category: 'Backend / Full-Stack',
    description:
      'Production-oriented biomedical waste management platform for managing organizations, facilities, waste workflows, authentication, permissions and audit activity.',
    technologies: ['Node.js', 'Express.js', 'MySQL', 'JWT', 'React.js'],
    highlight: '20+ REST APIs',
    link: 'https://example.com',
    github: 'https://github.com/',
    image: biomedicalWasteImage,
    alt: 'Biomedical Waste Management System dashboard',
  },
  {
    id: 'stock-inventory',
    title: 'Stock Inventory Management System',
    category: 'Full-Stack',
    description:
      'Full-stack inventory management application for managing products, stock-in and stock-out transactions, search, pagination, dashboard analytics and Excel reports.',
    technologies: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    highlight: '50+ Products',
    link: 'https://example.com',
    github: 'https://github.com/',
    image: stockInventoryImage,
    alt: 'Stock Inventory Management System dashboard',
  },
  {
    id: 'shopping-app',
    title: 'Shopping Application',
    category: 'Java Full-Stack',
    description:
      'E-commerce web application built using MVC architecture with authentication, role-based access, shopping cart, checkout and order management.',
    technologies: ['Java', 'Spring MVC', 'Servlets', 'MySQL'],
    link: 'https://example.com',
    github: 'https://github.com/',
    image: shoppingImage,
    alt: 'Shopping Application dashboard',
  },
  {
    id: 'citrus-disease',
    title: 'Citrus Disease Identification',
    category: 'Machine Learning / Application',
    description:
      'Application for identifying citrus plant diseases from images and helping users recognize potential disease conditions.',
    technologies: null,
    techComingSoon: true,
    link: 'https://example.com',
    github: 'https://github.com/',
    image: citrusDiseaseImage,
    alt: 'Citrus Disease Identification dashboard',
  },
]

export default projects
