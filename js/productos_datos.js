const productosDB = [
    // ==========================================
    // TARJETAS GRÁFICAS (GPUs)
    // ==========================================
    {
        id: "GPU-5080",
        nombre: "NVIDIA GeForce RTX 5080",
        marca: "NVIDIA",
        pais: "USA",
        uso: "gaming",
        componente: "tarjeta gráfica",
        precio: 5200,
        imagen: "assets/img/GPU-imagen/1.png",
        especificaciones: {
            arquitectura: "Ada Lovelace",
            memoriaVRAM: "16 GB GDDR7",
            interfaz: "PCIe 5.0"
        },
        descripcion: "Tarjeta gráfica de gama alta diseñada para gaming extremo y resoluciones 4K.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "GPU-5070T",
        nombre: "NVIDIA GeForce RTX 5070 Ti",
        marca: "NVIDIA",
        pais: "USA",
        uso: "profesional",
        componente: "tarjeta gráfica",
        precio: 3800,
        imagen: "assets/img/GPU-imagen/2.png",
        especificaciones: {
            arquitectura: "Ada Lovelace",
            memoriaVRAM: "16 GB GDDR7",
            interfaz: "PCIe 5.0"
        },
        descripcion: "Potencia ideal para renderizado 3D y flujos de trabajo profesionales pesados.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "GPU-5070",
        nombre: "NVIDIA GeForce RTX 5070",
        marca: "NVIDIA",
        pais: "USA",
        uso: "gaming",
        componente: "tarjeta gráfica",
        precio: 2950,
        imagen: "assets/img/GPU-imagen/3.png",
        especificaciones: {
            arquitectura: "Ada Lovelace",
            memoriaVRAM: "12 GB GDDR7",
            interfaz: "PCIe 5.0"
        },
        descripcion: "Excelente equilibrio entre rendimiento y precio para gaming en 1440p.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "GPU-5060T",
        nombre: "NVIDIA GeForce RTX 5060 Ti",
        marca: "NVIDIA",
        pais: "USA",
        uso: "gaming",
        componente: "tarjeta gráfica",
        precio: 2100,
        imagen: "assets/img/GPU-imagen/4.png",
        especificaciones: {
            arquitectura: "Ada Lovelace",
            memoriaVRAM: "8 GB GDDR7",
            interfaz: "PCIe 5.0"
        },
        descripcion: "Rendimiento sólido para jugar a altas tasas de cuadros en 1080p.",
        garantia: "2 años",
        disponibilidad: true
    },
    {
        id: "GPU-5060",
        nombre: "NVIDIA GeForce RTX 5060",
        marca: "NVIDIA",
        pais: "USA",
        uso: "cotidiano",
        componente: "tarjeta gráfica",
        precio: 1650,
        imagen: "assets/img/GPU-imagen/5.png",
        especificaciones: {
            arquitectura: "Ada Lovelace",
            memoriaVRAM: "8 GB GDDR7",
            interfaz: "PCIe 5.0"
        },
        descripcion: "Ideal para usuarios que buscan buen rendimiento en tareas de edición ligera y juegos e-sports.",
        garantia: "2 años",
        disponibilidad: true
    },
    {
        id: "GPU-5060-2", // Se agregó "-2" al ID para evitar conflictos con el producto anterior
        nombre: "NVIDIA GeForce RTX 5060",
        marca: "NVIDIA",
        pais: "USA",
        uso: "cotidiano",
        componente: "tarjeta gráfica",
        precio: 1650,
        imagen: "assets/img/GPU-imagen/6.png",
        especificaciones: {
            arquitectura: "Ada Lovelace",
            memoriaVRAM: "8 GB GDDR7",
            interfaz: "PCIe 5.0"
        },
        descripcion: "Versión alternativa de ensamblador. Ideal para edición ligera y juegos.",
        garantia: "2 años",
        disponibilidad: true
    },
    {
        id: "GPU-9070X",
        nombre: "AMD Radeon RX 9070 XT",
        marca: "AMD",
        pais: "USA",
        uso: "gaming",
        componente: "tarjeta gráfica",
        precio: 3400,
        imagen: "assets/img/GPU-imagen/7.png",
        especificaciones: {
            arquitectura: "RDNA 4",
            memoriaVRAM: "16 GB GDDR6",
            interfaz: "PCIe 5.0"
        },
        descripcion: "Alto rendimiento gráfico para entusiastas de AMD y resoluciones altas.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "GPU-9070",
        nombre: "AMD Radeon RX 9070",
        marca: "AMD",
        pais: "USA",
        uso: "gaming",
        componente: "tarjeta gráfica",
        precio: 2800,
        imagen: "assets/img/GPU-imagen/8.png",
        especificaciones: {
            arquitectura: "RDNA 4",
            memoriaVRAM: "12 GB GDDR6",
            interfaz: "PCIe 5.0"
        },
        descripcion: "Opción competitiva de AMD para gaming exigente a 1440p.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "GPU-9060X",
        nombre: "AMD Radeon RX 9060 XT",
        marca: "AMD",
        pais: "USA",
        uso: "gaming",
        componente: "tarjeta gráfica",
        precio: 1950,
        imagen: "assets/img/GPU-imagen/9.png",
        especificaciones: {
            arquitectura: "RDNA 4",
            memoriaVRAM: "12 GB GDDR6",
            interfaz: "PCIe 5.0"
        },
        descripcion: "Gráfica potente en la gama media para disfrutar de juegos actuales con fluidez.",
        garantia: "2 años",
        disponibilidad: true
    },
    {
        id: "GPU-9060",
        nombre: "AMD Radeon RX 9060",
        marca: "AMD",
        pais: "USA",
        uso: "cotidiano",
        componente: "tarjeta gráfica",
        precio: 1400,
        imagen: "assets/img/GPU-imagen/10.png",
        especificaciones: {
            arquitectura: "RDNA 4",
            memoriaVRAM: "8 GB GDDR6",
            interfaz: "PCIe 4.0"
        },
        descripcion: "Excelente opción de entrada para setups de uso diario y juegos competitivos.",
        garantia: "2 años",
        disponibilidad: true
    },

    // ==========================================
    // PROCESADORES (CPUs)
    // ==========================================
    {
        id: "CPU-14900K",
        nombre: "Intel Core i9-14900K / 15900K",
        marca: "Intel",
        pais: "USA",
        uso: "profesional",
        componente: "procesador",
        precio: 2950,
        imagen: "assets/img/CPU-imagen/11.png",
        especificaciones: {
            nucleos: 24,
            hilos: 32,
            frecuenciaMaxima: "6.0 GHz"
        },
        descripcion: "Procesador tope de gama para máxima productividad y cargas de trabajo extremas.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "CPU-14700K",
        nombre: "Intel Core i7-14700K / 15700K",
        marca: "Intel",
        pais: "USA",
        uso: "profesional",
        componente: "procesador",
        precio: 2100,
        imagen: "assets/img/CPU-imagen/12.png",
        especificaciones: {
            nucleos: 20,
            hilos: 28,
            frecuenciaMaxima: "5.6 GHz"
        },
        descripcion: "Gran balance entre poder de cálculo multinúcleo y rendimiento en single-core.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "CPU-14600K",
        nombre: "Intel Core i5-14600K / 15500",
        marca: "Intel",
        pais: "USA",
        uso: "profesional",
        componente: "procesador",
        precio: 1450,
        imagen: "assets/img/CPU-imagen/13.png",
        especificaciones: {
            nucleos: 14,
            hilos: 20,
            frecuenciaMaxima: "5.3 GHz"
        },
        descripcion: "La mejor opción calidad-precio para armar equipos para diseño y desarrollo.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "CPU-14400",
        nombre: "Intel Core i5-14400 / 14500",
        marca: "Intel",
        pais: "USA",
        uso: "cotidiano",
        componente: "procesador",
        precio: 980,
        imagen: "assets/img/CPU-imagen/14.png",
        especificaciones: {
            nucleos: 10,
            hilos: 16,
            frecuenciaMaxima: "4.7 GHz"
        },
        descripcion: "Rendimiento eficiente y bajo consumo para tareas de oficina y estudios.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "CPU-9950X",
        nombre: "AMD Ryzen 9 9950X",
        marca: "AMD",
        pais: "USA",
        uso: "profesional",
        componente: "procesador",
        precio: 2650,
        imagen: "assets/img/CPU-imagen/15.png",
        especificaciones: {
            nucleos: 16,
            hilos: 32,
            frecuenciaMaxima: "5.7 GHz"
        },
        descripcion: "Monstruo del renderizado y tareas pesadas con la arquitectura Zen 5.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "CPU-9700X",
        nombre: "AMD Ryzen 7 9700X / 7800X3D",
        marca: "AMD",
        pais: "USA",
        uso: "gaming",
        componente: "procesador",
        precio: 1850,
        imagen: "assets/img/CPU-imagen/16.png",
        especificaciones: {
            nucleos: 8,
            hilos: 16,
            frecuenciaMaxima: "5.5 GHz"
        },
        descripcion: "El rey indiscutible para gaming gracias a su tecnología y alta frecuencia.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "CPU-9600X",
        nombre: "AMD Ryzen 5 9600X",
        marca: "AMD",
        pais: "USA",
        uso: "cotidiano",
        componente: "procesador",
        precio: 1150,
        imagen: "assets/img/CPU-imagen/17.png",
        especificaciones: {
            nucleos: 6,
            hilos: 12,
            frecuenciaMaxima: "5.4 GHz"
        },
        descripcion: "Eficiencia pura para sistemas de uso diario, permitiendo multitarea fluida.",
        garantia: "3 años",
        disponibilidad: true
    },
    {
        id: "CPU-7600",
        nombre: "AMD Ryzen 5 7600",
        marca: "AMD",
        pais: "USA",
        uso: "cotidiano",
        componente: "procesador",
        precio: 980,
        imagen: "assets/img/CPU-imagen/18.png",
        especificaciones: {
            nucleos: 6,
            hilos: 12,
            frecuenciaMaxima: "5.1 GHz"
        },
        descripcion: "Procesador económico de excelente desempeño para trabajo de oficina.",
        garantia: "3 años",
        disponibilidad: true
    },

    // ==========================================
    // MEMORIA RAM
    // ==========================================
    {
        id: "RAM-019",
        nombre: "Corsair Vengeance 8GB DDR5",
        marca: "Corsair",
        pais: "USA",
        uso: "cotidiano",
        componente: "memoria ram",
        precio: 180,
        imagen: "assets/img/RAM-imagen/19.png",
        especificaciones: {
            capacidad: "8 GB",
            tipo: "DDR5",
            velocidad: "4800 MHz"
        },
        descripcion: "Memoria RAM veloz ideal para sistemas básicos o como módulo de expansión.",
        garantia: "De por vida",
        disponibilidad: true
    },
    {
        id: "RAM-020",
        nombre: "Kingston FURY Beast 8GB DDR5",
        marca: "Kingston",
        pais: "USA",
        uso: "cotidiano",
        componente: "memoria ram",
        precio: 190,
        imagen: "assets/img/RAM-imagen/20.png",
        especificaciones: {
            capacidad: "8 GB",
            tipo: "DDR5",
            velocidad: "4800 MHz"
        },
        descripcion: "Fiabilidad garantizada para el uso diario en tareas ofimáticas.",
        garantia: "De por vida",
        disponibilidad: true
    },
    {
        id: "RAM-021",
        nombre: "Corsair Vengeance 16GB (2x8GB) DDR5",
        marca: "Corsair",
        pais: "USA",
        uso: "gaming",
        componente: "memoria ram",
        precio: 320,
        imagen: "assets/img/RAM-imagen/21.png",
        especificaciones: {
            capacidad: "16 GB (2x8GB)",
            tipo: "DDR5",
            velocidad: "5200 MHz"
        },
        descripcion: "Kit Dual Channel perfecto para optimizar los FPS en juegos modernos.",
        garantia: "De por vida",
        disponibilidad: true
    },
    {
        id: "RAM-022",
        nombre: "Kingston FURY Beast 16GB (2x8GB) DDR5",
        marca: "Kingston",
        pais: "USA",
        uso: "gaming",
        componente: "memoria ram",
        precio: 340,
        imagen: "assets/img/RAM-imagen/22.png",
        especificaciones: {
            capacidad: "16 GB (2x8GB)",
            tipo: "DDR5",
            velocidad: "5600 MHz"
        },
        descripcion: "Velocidad e iluminación sutil para configuraciones orientadas al gaming.",
        garantia: "De por vida",
        disponibilidad: true
    },
    {
        id: "RAM-023",
        nombre: "Corsair Vengeance 32GB (2x16GB) DDR5",
        marca: "Corsair",
        pais: "USA",
        uso: "profesional",
        componente: "memoria ram",
        precio: 620,
        imagen: "assets/img/RAM-imagen/23.png",
        especificaciones: {
            capacidad: "32 GB (2x16GB)",
            tipo: "DDR5",
            velocidad: "6000 MHz"
        },
        descripcion: "Multitarea pesada sin cuellos de botella para editores y desarrolladores.",
        garantia: "De por vida",
        disponibilidad: true
    },
    {
        id: "RAM-024",
        nombre: "G.Skill Trident Z5 32GB (2x16GB) DDR5",
        marca: "G.Skill",
        pais: "Taiwán",
        uso: "profesional",
        componente: "memoria ram",
        precio: 690,
        imagen: "assets/img/RAM-imagen/24.png",
        especificaciones: {
            capacidad: "32 GB (2x16GB)",
            tipo: "DDR5",
            velocidad: "6400 MHz"
        },
        descripcion: "Rendimiento premium con latencias bajas para estaciones de trabajo.",
        garantia: "De por vida",
        disponibilidad: true
    },
    {
        id: "RAM-025",
        nombre: "Corsair Dominator 64GB (2x32GB) DDR5",
        marca: "Corsair",
        pais: "USA",
        uso: "profesional",
        componente: "memoria ram",
        precio: 1250,
        imagen: "assets/img/RAM-imagen/25.png",
        especificaciones: {
            capacidad: "64 GB (2x32GB)",
            tipo: "DDR5",
            velocidad: "6000 MHz"
        },
        descripcion: "La máxima capacidad y diseño térmico para virtualización y diseño 3D masivo.",
        garantia: "De por vida",
        disponibilidad: true
    },
    {
        id: "RAM-026",
        nombre: "Kingston FURY Beast 64GB (2x32GB) DDR5",
        marca: "Kingston",
        pais: "USA",
        uso: "profesional",
        componente: "memoria ram",
        precio: 1180,
        imagen: "assets/img/RAM-imagen/26.png",
        especificaciones: {
            capacidad: "64 GB (2x32GB)",
            tipo: "DDR5",
            velocidad: "5600 MHz"
        },
        descripcion: "Estabilidad a toda prueba para sistemas donde la capacidad es crucial.",
        garantia: "De por vida",
        disponibilidad: true
    },

    // ==========================================
    // ALMACENAMIENTO (SSDs)
    // ==========================================
    {
        id: "SSD-027",
        nombre: "Samsung 990 PRO 512GB NVMe PCIe 4.0",
        marca: "Samsung",
        pais: "Corea",
        uso: "cotidiano",
        componente: "almacenamiento",
        precio: 320,
        imagen: "assets/img/MEMORIA-imagen/27.png",
        especificaciones: {
            capacidad: "512 GB",
            interfaz: "NVMe PCIe 4.0",
            velocidadLectura: "7450 MB/s"
        },
        descripcion: "Arranque veloz y sistema ágil para usuarios que necesitan calidad y velocidad.",
        garantia: "5 años",
        disponibilidad: true
    },
    {
        id: "SSD-028",
        nombre: "WD Black SN850X / SN770 1TB NVMe PCIe 4.0",
        marca: "WD",
        pais: "USA",
        uso: "gaming",
        componente: "almacenamiento",
        precio: 480,
        imagen: "assets/img/MEMORIA-imagen/28.png",
        especificaciones: {
            capacidad: "1 TB",
            interfaz: "NVMe PCIe 4.0",
            velocidadLectura: "7300 MB/s"
        },
        descripcion: "Tiempos de carga mínimos en videojuegos gracias a la tecnología de WD Black.",
        garantia: "5 años",
        disponibilidad: true
    },
    {
        id: "SSD-029",
        nombre: "Crucial T700 / P310 1TB NVMe PCIe 5.0",
        marca: "Crucial",
        pais: "USA",
        uso: "profesional",
        componente: "almacenamiento",
        precio: 720,
        imagen: "assets/img/MEMORIA-imagen/29.png",
        especificaciones: {
            capacidad: "1 TB",
            interfaz: "NVMe PCIe 5.0",
            velocidadLectura: "11700 MB/s"
        },
        descripcion: "Velocidades de la nueva generación PCIe 5.0 para transferencias instantáneas.",
        garantia: "5 años",
        disponibilidad: true
    },
    {
        id: "SSD-030",
        nombre: "Samsung 990 PRO / WD Black 2TB NVMe PCIe 4.0",
        marca: "Samsung / WD",
        pais: "Corea / USA",
        uso: "profesional",
        componente: "almacenamiento",
        precio: 980,
        imagen: "assets/img/MEMORIA-imagen/30.png",
        especificaciones: {
            capacidad: "2 TB",
            interfaz: "NVMe PCIe 4.0",
            velocidadLectura: "7450 MB/s"
        },
        descripcion: "Gran capacidad de almacenamiento para guardar proyectos enteros y librerías masivas de texturas.",
        garantia: "5 años",
        disponibilidad: true
    }
];