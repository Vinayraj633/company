// ONE place to edit all website content.
// asset('images/x.jpg') -> correct file path both locally and on GitHub Pages (sub-folder hosting).
export const asset = (p) => import.meta.env.BASE_URL + String(p).replace(/^\//, '');
export const company = {
  name: 'Surve Infotech Pvt. Ltd.',
  founded: 1995,
  location: '1st Floor, Kolhapur Engg.Assn Building Shivaji Udyamnagar,Engineering Building, Kolhapur-416008,Maharashtra, India',
  description: 'IT solutions, software development, GIS and drone survey services to help organizations grow and transform digitally.',
  about: 'Surve Infotech Pvt. Ltd. is a distinguished engineering company, deeply committed to delivering top-notch technical services and innovative software solutions. With a keen focus on drawing preparation, design, digitization, and application development, we have carved a niche for ourselves in the engineering sector.',
  servicesIntro: '30+ years of engineering excellence and digital innovation. At Surve Infotech Pvt. Ltd., we combine technology, precision, and expertise to deliver solutions that drive growth and transformation.',
};

export const contact = {
  location: '1st Floor, Kolhapur Engg.Assn Building Shivaji Udyamnagar,Engineering Building, Kolhapur-416008,Maharashtra, India',
  email: 'info@surveindia.com',   // <-- put your real email here
  phone: '0231 2655436'    // <-- put your real phone here
};

export const nav = [
  { name: 'Home', href: '#top', id: 'top' },
  { name: 'Services', href: '#services', id: 'services' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Vision', href: '#vision', id: 'vision' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Contact', href: '#contact', id: 'contact' }
];

export const services = [
  { slug: 'gis-mapping', name: 'GIS & Mapping Solutions', short: 'Transform geographic information into actionable spatial intelligence.', image: asset('images/gis.jpg'), details: 'GIS mapping, digitization, spatial data organization, map production and location-based technical workflows.', features: ['Geospatial data digitization', 'Mapping and visualization', 'Spatial data management', 'GIS-driven workflows'] },
  { slug: 'drone-surveys', name: 'Drone Surveys', short: 'Capture the world from above with precise aerial survey workflows.', image: asset('images/drone.jpg'), details: 'Drone-assisted aerial surveys and visual documentation to support engineering, terrain understanding and project planning.', features: ['Aerial site documentation', 'Survey imagery', 'Terrain visualization', 'Project monitoring support'] },
  { slug: 'software-development', name: 'Software Development / Android', short: 'Purpose-built applications that simplify complex work.', image: asset('images/software.jpg'), details: 'Custom software and Android application development for data-centric, technical and business workflows.', features: ['Web applications', 'Android applications', 'Workflow digitization', 'Custom dashboards'] },
  { slug: 'engineering-cad', name: 'Engineering & CAD Services', short: 'Engineering precision translated into dependable digital drawings.', image: asset('images/cad.jpg'), details: 'Technical drawing preparation, CAD drafting, engineering design support and drawing digitization.', features: ['CAD drafting', 'Drawing preparation', 'Digitization', 'Design documentation'] },
  { slug: 'remote-sensing', name: 'Remote Sensing & Digital Image Processing', short: 'See patterns and possibilities hidden in complex imagery.', image: asset('images/remote.jpg'), details: 'Remote sensing workflows, satellite imagery interpretation and digital image processing for spatial insights.', features: ['Satellite imagery', 'Image processing', 'Visual interpretation', 'Geospatial analysis support'] }
];

export const milestones = [
  { year: '1995', title: 'Our beginning', description: 'Established in 1995 as Surve Consultancy Services Pvt. Ltd. Started Computer Aided Design and Drafting Services, Digitisation, Scanning and Reverse Engineering Services.' },
  { year: '1998', title: 'Software development', description: 'Started software development services.' },
  { year: '2005', title: 'New name', description: 'Changed name as Surve Infotech Pvt. Ltd.' },
  { year: '2006', title: 'GIS / Mapping & MRSAC', description: 'Started GIS / Mapping services. Empaneled member with Maharashtra Remote Sensing Application Centre (MRSAC), Nagpur.' },
  { year: '2018', title: 'DGPS Survey', description: 'Started DGPS Survey services.' },
  { year: '2020', title: 'COVID-19 contribution', description: 'Contribution in the COVID-19 pandemic period (2020-21) to District Administration through a web-based dashboard for monitoring and health data collection of 11.5 lakh citizens through Android-based mobiles and remedies distribution for Kolhapur District - MAHAAYUSH, with health analysis and hospital bed availability. KOLHAPURI WARRIORS DASHBOARD for resource and volunteer management.' },
  { year: '2022', title: 'Geology & Mining empanelment', description: 'Empanelment with Dept of Geology and Mining, Govt of Maharashtra.' },
  { year: '2023', title: 'Drone Survey', description: 'Started Drone survey services.' },
  { year: '2024', title: 'PWD empanelment', description: 'Empanelment with PWD, Maharashtra.' },
  { year: '2025', title: 'ISO 9001 Certified', description: '' }
];

export const objectives = [
  'Essential, innovative and cost-effective technology solutions.',
  'To create valuable services and products for organizations.',
  'To lead in providing strategic IT / ITES solutions.',
  'To earn the trust of clients as quality solutions and services providers.'
];

export const vision = 'We are an experienced, energetic and innovative IT-enabled service providing company, based in Maharashtra, India, that provides solutions in the Engineering and GIS field.';

export const projects = [
  { slug: 'geospatial-mapping', title: 'Geospatial Mapping', category: 'GIS', image: asset('images/gis.jpg'), description: 'Illustrative GIS mapping and geospatial visualization showcase.' },
  { slug: 'aerial-survey', title: 'Aerial Survey Workflows', category: 'Drone Survey', image: asset('images/drone.jpg'), description: 'Illustrative aerial survey and site documentation showcase.' },
  { slug: 'digital-engineering', title: 'Digital Engineering', category: 'Engineering', image: asset('images/cad.jpg'), description: 'Illustrative CAD drawing and technical design showcase.' },
  { slug: 'digital-applications', title: 'Digital Applications', category: 'Software', image: asset('images/software.jpg'), description: 'Illustrative custom software and Android application showcase.' }
];

export const technology = [
  { name: 'Geographic Information Systems', icon: 'Map', detail: 'Spatial mapping and geospatial information workflows.' },
  { name: 'Drone Surveying', icon: 'Plane', detail: 'Aerial imaging and field survey support.' },
  { name: 'CAD & Engineering Design', icon: 'PenTool', detail: 'Technical drawings and engineering digitization.' },
  { name: 'Remote Sensing', icon: 'Satellite', detail: 'Satellite imagery and digital image processing.' },
  { name: 'Software Engineering', icon: 'Code2', detail: 'Web, Android and custom digital tools.' }
];
