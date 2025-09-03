import { BookText, CodeSquare, HomeIcon, UserRound, Linkedin, Twitter, Rss, Twitch, Youtube, Crop, Pencil, Computer, Book, Rocket, Speech } from "lucide-react";

export const socialNetworks = [
    {
        id: 1,
        logo: <Youtube size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 2,
        logo: <Linkedin size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 3,
        logo: <Twitter size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 4,
        logo: <Rss size={30} strokeWidth={1} />,
        src: "#!",
    },
    {
        id: 5,
        logo: <Twitch size={30} strokeWidth={1} />,
        src: "#!",
    },
];


export const itemsNavbar = [
    {
        id: 1,
        title: "Home",
        icon: <HomeIcon size={25} color="#fff" strokeWidth={1} />,
        link: "/",
    },
    {
        id: 2,
        title: "User",
        icon: <UserRound size={25} color="#fff" strokeWidth={1} />,
        link: "/about-me",
    },
    {
        id: 3,
        title: "Book",
        icon: <BookText size={25} color="#fff" strokeWidth={1} />,
        link: "/services",
    },
    {
        id: 4,
        title: "Target",
        icon: <CodeSquare size={25} color="#fff" strokeWidth={1} />,
        link: "/portfolio",
    },
   
];

export const dataAboutPage = [
   
    { 
        id: 1,
        title: "Primer semestre de estudio",
        subtitle: "Módulo básico de bases de datos",
        description: "Aprendí conceptos fundamentales sobre bases de datos, modelamiento entidad-relación, normalización y consultas en MySQL.",
        date: "Marzo 2024",
    },
    {
        id: 2,
        title: "Aprendizaje de C++",
        subtitle: "Proyecto académico: Logística Sustentable",
        description: "Desarrollé un proyecto grupal utilizando C++ para simular procesos logísticos sostenibles. Aprendí estructuras de control, uso de funciones y manejo de datos.",
        date: "Agost 2024",
    },
    {
        id: 3,
        title: "Desarrollo Web con HTML y PHP",
        subtitle: "Proyecto educativo independiente",
        description: "Diseñé y programé un sitio web funcional utilizando HTML, CSS y PHP, incluyendo conexión con bases de datos MySQL para gestión de usuarios y contenido dinámico.",
        date: "Dic 2024",
    },
    { 
        id: 4, 
        title: "Proyecto actual con React", 
        subtitle: "Desarrollo Frontend Moderno",
        description: "Actualmente estoy trabajando en un proyecto web utilizando React, enfocándome en componentes reutilizables, hooks, enrutamiento y consumo de APIs. Mejora continua en buenas prácticas de desarrollo frontend.",
        date: "Sep 2025",
    },
];


export const dataCounter = [
    {
        id: 0,
        endCounter: 2,
        text: "Años de experiencia",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 70,
        endCounter: 80,
        text: "Horas Estudiando APPs moviles",
        lineRight: true,
        lineRightMobile: false,
    },
    {
        id: 2,
        endCounter:4,
        text: "Proyectos finalizados",
        lineRight: true,
        lineRightMobile: true,
    },
];

export const serviceData = [
    {
    icon: <Crop />,
    title: "Identidad Visual",
    description: "Diseño de una marca clara y coherente que conecta con tu audiencia.",
},
{
    icon: <Pencil />, 
    title: "Diseño Web", 
    description: "Interfaces modernas y usables, pensadas para el usuario.", 
},
{
    icon: <Computer />,
    title: "Desarrollo Frontend",
    description: "Sitios web adaptables, rápidos y hechos a medida.",
},
{
    icon: <Book />,
    title: "Redacción Digital",
    description: "Textos claros y atractivos que transmiten tu mensaje.",
},
{
    icon: <Rocket />,
    title: "SEO",
    description: "Estrategias para destacar y mejorar tu visibilidad online.",
},


];

export const dataPortfolio = [
    {
        id: 1,
        title: "Login Android",
        image: "/image-11.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 2,
        title: "Pagina web E-comerce",
        image: "/imagen-22.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    {
        id: 3,
        title: "Proyecto ERP",
        image: "/image-3.png",
        urlGithub: "#!",
        urlDemo: "#!",
    },
    
];

export const dataTestimonials = [
    {
        id: 1,
        name: "George Snow",
        description:
            "¡Increíble plataforma! Los testimonios aquí son genuinos y me han ayudado a tomar decisiones informadas. ¡Altamente recomendado!",
        imageUrl: "/profile1.png",
    },
    {
        id: 2,
        name: "Juan Pérez",
        description:
            "Me encanta la variedad de testimonios disponibles en esta página. Es inspirador ver cómo otras personas han superado desafíos similares a los míos. ¡Gracias por esta invaluable fuente de motivación!",
        imageUrl: "/profile2.png",
    },
    {
        id: 3,
        name: "María García",
        description:
            "Excelente recurso para obtener opiniones auténticas sobre diferentes productos y servicios. Me ha ayudado mucho en mis compras en línea. ¡Bravo por este sitio!",
        imageUrl: "/profile3.png",
    },
    {
        id: 4,
        name: "Laura Snow",
        description:
            "¡Qué descubrimiento tan fantástico! Los testimonios aquí son honestos y detallados. Me siento más seguro al tomar decisiones después de leer las experiencias compartidas por otros usuarios.",
        imageUrl: "/profile4.png",
    },
    {
        id: 5,
        name: "Carlos Sánchez",
        description:
            "Una joya en la web. Los testimonios son fáciles de encontrar y están bien organizados. ¡Definitivamente mi destino número uno cuando necesito referencias confiables!",
        imageUrl: "/profile5.png",
    },
    {
        id: 6,
        name: "Antonio Martínez",
        description:
            "¡Fantástico recurso para aquellos que buscan validación antes de tomar decisiones importantes! Los testimonios aquí son veraces y realmente útiles. ¡Gracias por simplificar mi proceso de toma de decisiones!",
        imageUrl: "/profile6.png",
    },
];