export type Testimonial = {
  id: number;
  name: string;
  linkedinUrl?: string;
  role: string;
  project: string;
  rating: string;
  date: string;
  datePublished: string;
  text: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Edwin Torres Muñiz",
    role: "Backend Developer | PHP, Laravel, Java, Spring Boot",
    project: "Desarrollo de base de datos",
    rating: "4.8",
    date: "12 de julio de 2025",
    datePublished: "2025-07-12",
    text: "Trabajar con Aldair ha sido una experiencia muy positiva, mas allá del gran talento que tiene para el desarrollo backend lo que realmente lo hace destacar es la gran capacidad que tiene para convertir los retos y obstáculos en oportunidades. haciendo que su participación sea indispensable en cualquier proyecto colaborativo.",
  },
  {
    id: 2,
    name: "Carlos De La Rosa",
    linkedinUrl: "https://www.linkedin.com/in/carlosdlrb",
    role: "Desarrollador de Software | Laravel · React.js · Java · .NET · Vue",
    project: "Desarrollo de aplicaciones",
    rating: "5.0",
    date: "28 de junio de 2025",
    datePublished: "2025-06-28",
    text: "Trabajar con Aldair fue muy positivo. Destacó por su capacidad para adaptarse rápidamente, resolver problemas con eficacia y mantener una comunicación clara. Su enfoque en la calidad del código y su compromiso con el proyecto fueron claves para lograr los objetivos propuestos. Además, aportó ideas valiosas y demostró una actitud proactiva en todo momento. Sin duda, es un gran aporte para cualquier equipo de desarrollo.",
  },
  {
    id: 3,
    name: "Carlos Daniel Escobar Lastre",
    linkedinUrl: "https://www.linkedin.com/in/escobar-carlos",
    role: "Desarrollador Web | PHP · Laravel · Vue · React · JavaScript | Tecnólogo en Desarrollo de Software",
    project: "Desarrollo de aplicaciones",
    rating: "5.0",
    date: "27 de junio de 2025",
    datePublished: "2025-06-27",
    text: "Con Aldair ha avanzado de manera positiva. Desde el inicio, hemos logrado establecer una comunicación fluida y una buena distribución de tareas. Aldair ha demostrado compromiso y responsabilidad, aportando ideas útiles y cumpliendo con los plazos establecidos. Gracias a la colaboración mutua, hemos logrado cumplir con los objetivos iniciales y estamos encaminados hacia una fase de cierre productiva. En general, ha sido una experiencia enriquecedora y eficiente en términos de trabajo en equipo.",
  },
  {
    id: 4,
    name: "Adrian Castro",
    linkedinUrl: "https://www.linkedin.com/in/adrian-castro-241857149",
    role: "Desarrollador FullStack",
    project: "Desarrollo de aplicaciones",
    rating: "5.0",
    date: "27 de junio de 2025",
    datePublished: "2025-06-27",
    text: "Tuve la oportunidad de trabajar con Aldair en el desarrollo de aplicaciones y fue una experiencia altamente positiva. Se destaca por su sólida capacidad técnica, su enfoque en crear soluciones de calidad y su constante disposición para colaborar y proponer ideas efectivas. Siempre demostró compromiso, iniciativa y un excelente trabajo en equipo. Lo recomiendo plenamente para cualquier proyecto relacionado con desarrollo de aplicaciones.",
  },
  {
    id: 5,
    name: "Jeyson Miranda",
    linkedinUrl: "https://www.linkedin.com/in/jeyson-miranda",
    role: "Desarrollador de Software | Full Stack | Java, Python, Node.js, Spring Boot, SQL | APIs REST",
    project: "Desarrollo de base de datos",
    rating: "4.8",
    date: "25 de junio de 2025",
    datePublished: "2025-06-25",
    text: "Trabajar con Aldair ha sido una experiencia excelente. Desde el inicio del proyecto demostró una gran capacidad técnica, especialmente en desarrollo backend, y siempre estuvo dispuesto a proponer soluciones eficaces ante los desafíos que surgieron. Su comunicación fue clara, constante y orientada al cumplimiento de los objetivos. Se notó su compromiso con la calidad del código y la usabilidad del producto final. Sin duda, alguien confiable y proactivo que suma mucho valor a cualquier equipo.",
  },
  {
    id: 6,
    name: "Martin Medrano",
    linkedinUrl: "https://www.linkedin.com/in/martin-medrano",
    role: "Desarrollador Software | Construyendo experiencias web completas de inicio a fin",
    project: "Desarrollo web",
    rating: "5.0",
    date: "25 de junio de 2025",
    datePublished: "2025-06-25",
    text: "Tuve la oportunidad de trabajar con Aldair como desarrollador web y fue una experiencia excelente. Destaca por su habilidad técnica, su enfoque en la calidad del código y su disposición para colaborar y aportar soluciones efectivas. Siempre mostró compromiso, proactividad y un gran espíritu de equipo. Totalmente recomendado.",
  },
];
