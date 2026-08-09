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
      'A comprehensive system for managing biomedical waste operations across organizations and facilities. Supports organization onboarding, hospital-agency coordination, and end-to-end waste workflows. Includes secure user access, activity tracking, and audit management for better compliance and traceability.',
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
      'A complete inventory management system for managing products and stock transactions efficiently. Supports stock-in and stock-out operations with search, pagination, and dashboard analytics. Also provides Excel report generation to simplify inventory tracking and reporting.',
    technologies: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    highlight: '50+ Products',
    link: 'https://example.com',
    github: 'https://github.com/RutikaV23/stock-inventory-management-system',
    image: stockInventoryImage,
    alt: 'Stock Inventory Management System dashboard',
  },
  {
    id: 'shopping-app',
    title: 'Shopping Application',
    category: 'Java Full-Stack',
    description:
      'An e-commerce application designed to provide a complete online shopping experience. Supports customer and administrator roles with secure access and product management. Includes shopping cart, checkout, and order management features for handling the complete purchase workflow.',
    technologies: ['Java', 'Spring MVC', 'Servlets', 'MySQL'],
    link: 'https://example.com',
    github: 'https://github.com/RutikaV23/ShoppingApplication',
    image: shoppingImage,
    alt: 'Shopping Application dashboard',
  },
  {
    id: 'citrus-disease',
    title: 'Citrus Disease Identification',
    category: 'Machine Learning / Application',
    description:
      'An application designed to identify diseases affecting citrus plants from uploaded leaf images. Analyzes the submitted image and provides the predicted disease along with relevant information. Helps users understand the detected condition and provides useful recommendations.',
    technologies: null,
    techComingSoon: true,
    link: 'https://example.com',
    github: 'https://github.com/',
    image: citrusDiseaseImage,
    alt: 'Citrus Disease Identification dashboard',
  },
]

export default projects
