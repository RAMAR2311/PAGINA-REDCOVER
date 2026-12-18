    // Catálogo maestro completo de dispositivos (cargado desde src/data/catalog.js)
    if (typeof allCatalogDevices === 'undefined' || !Array.isArray(allCatalogDevices) || allCatalogDevices.length === 0) {
      window.allCatalogDevices = [];
    }
    var _unusedFallback = [
      {
        id: 'iphone-duo-fold',
        category: 'iphone',
        badge: "Gama 2026 • Primer Plegable Apple",
        title: "iPhone Duo (Primer Smartphone Plegable de Apple)",
        price: 8999000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Revolución histórica 2026: El primer smartphone plegable de Apple con bisagra de Metal Líquido sin pliegue visible, pantalla desplegable Tandem OLED de 7.9\" y Chip A20 Pro.",
        specs: [
          "Doble pantalla: Externa 6.3\" Super Retina XDR + Interna Plegable 7.9\" Tandem OLED 120Hz",
          "Bisagra aeroespacial de Titanio y Metal Líquido con pliegue cero autorreparable",
          "Chip A20 Pro de 2nm con multitarea dividida estilo iPadOS y Apple Intelligence 3.0",
          "Sistema de triple cámara Pro de 48 MP + Face ID dual en ambas pantallas"
        ],
        variants: [
          "512 GB - Titanio Negro Espacial - $8.999.000",
          "1 TB - Titanio Plata - $10.199.000",
          "2 TB - Edición Especial Duo - $11.499.000"
        ],
        colors: [
          {
            "name": "Titanio Negro Espacial",
            "hex": "#1F2022"
          },
          {
            "name": "Titanio Plata Líquido",
            "hex": "#DCDFE3"
          },
          {
            "name": "Titanio Carmesí Edición Especial",
            "hex": "#8A1C27"
          }
        ]
      },
      {
        id: 'iphone-18-pro-max',
        category: 'iphone',
        badge: "Gama iPhone 18 (2026)",
        title: "iPhone 18 Pro Max (256GB - 2TB)",
        price: 6999000,
        img: IMG_IPHONE_PRO,
        shortDesc: "La máxima expresión tecnológica 2026: Chasis de Titanio Grado 5, Chip A20 Pro de 2nm, cámara con apertura mecánica variable y zoom periscópico 10x.",
        specs: [
          "Pantalla Super Retina XDR 6.9\" ProMotion 120Hz con Face ID bajo pantalla",
          "Chip A20 Pro a 2nm con Neural Engine de 64 núcleos y 12 GB de RAM",
          "Triple cámara trasera de 48 MP con apertura variable y Teleobjetivo 10x",
          "Batería de alta densidad con hasta 38 horas de reproducción de video"
        ],
        variants: [
          "256 GB - $6.999.000",
          "512 GB - $7.999.000",
          "1 TB - $9.199.000",
          "2 TB - $10.499.000"
        ],
        colors: [
          {
            "name": "Titanio Café Bronce",
            "hex": "#6E5446"
          },
          {
            "name": "Titanio Borgoña",
            "hex": "#5B2430"
          },
          {
            "name": "Titanio Morado Oscuro",
            "hex": "#3F334D"
          },
          {
            "name": "Titanio Negro Ónix",
            "hex": "#222224"
          }
        ]
      },
      {
        id: 'iphone-18-pro',
        category: 'iphone',
        badge: "Gama iPhone 18 (2026)",
        title: "iPhone 18 Pro (256GB - 1TB)",
        price: 5999000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Potencia Pro insignia de 2026 en 6.3\": Chasis de titanio aeroespacial, Face ID bajo pantalla, Chip A20 Pro y grabación Spatial Video 8K.",
        specs: [
          "Pantalla Super Retina XDR 6.3\" ProMotion con Dynamic Island ultrarreducida",
          "Chip A20 Pro de 2nm con trazado de rayos por hardware de 3.ª generación",
          "Sistema de cámaras Pro 48 MP en los 3 sensores + Control de Cámara háptico",
          "Carga ultrarrápida MagSafe de 45W y conectividad Wi-Fi 7 + Satélite"
        ],
        variants: [
          "256 GB - $5.999.000",
          "512 GB - $6.999.000",
          "1 TB - $8.199.000"
        ],
        colors: [
          {
            "name": "Titanio Café Bronce",
            "hex": "#6E5446"
          },
          {
            "name": "Titanio Borgoña",
            "hex": "#5B2430"
          },
          {
            "name": "Titanio Morado Oscuro",
            "hex": "#3F334D"
          },
          {
            "name": "Titanio Negro Ónix",
            "hex": "#222224"
          }
        ]
      },
      {
        id: 'iphone-17-pro-max',
        category: 'iphone',
        badge: "Gama iPhone 17 (2025/2026)",
        title: "iPhone 17 Pro Max (256GB - 1TB)",
        price: 6299000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Chip A19 Pro, 12 GB de RAM para Apple Intelligence avanzada y triple cámara trasera íntegramente de 48 MP con zoom óptico 5x.",
        specs: [
          "Pantalla Super Retina XDR 6.9\" antirreflejo con Ceramic Shield de nueva generación",
          "Chip A19 Pro con cámara de vapor térmica y 12 GB de RAM",
          "Tres cámaras traseras de 48 MP (Principal, Ultra Gran Angular y Teleobjetivo 5x) + Frontal 24 MP",
          "Hasta 35 horas de reproducción continua de video"
        ],
        variants: [
          "256 GB - $6.299.000",
          "512 GB - $7.299.000",
          "1 TB - $8.499.000"
        ],
        colors: [
          {
            "name": "Titanio Azul Oscuro",
            "hex": "#253447"
          },
          {
            "name": "Titanio Verde Teal",
            "hex": "#3E5C58"
          },
          {
            "name": "Titanio Natural",
            "hex": "#9B968F"
          },
          {
            "name": "Titanio Negro",
            "hex": "#2E2E30"
          }
        ]
      },
      {
        id: 'iphone-17-pro',
        category: 'iphone',
        badge: "Gama iPhone 17 (2025/2026)",
        title: "iPhone 17 Pro (256GB - 1TB)",
        price: 5399000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Diseño Pro de 6.3\" con triple sensor de 48 MP, cámara selfie TrueDepth de 24 MP y toda la potencia del Chip A19 Pro.",
        specs: [
          "Pantalla Super Retina XDR 6.3\" ProMotion Always-On 120Hz",
          "Chip A19 Pro con 12 GB de memoria unificada",
          "Grabación ProRes 4K a 120 fps y Audio Espacial de estudio",
          "Acabados: Titanio Azul Oscuro, Titanio Natural, Titanio Plata y Negro"
        ],
        variants: [
          "256 GB - $5.399.000",
          "512 GB - $6.399.000",
          "1 TB - $7.599.000"
        ],
        colors: [
          {
            "name": "Titanio Azul Oscuro",
            "hex": "#253447"
          },
          {
            "name": "Titanio Verde Teal",
            "hex": "#3E5C58"
          },
          {
            "name": "Titanio Natural",
            "hex": "#9B968F"
          },
          {
            "name": "Titanio Negro",
            "hex": "#2E2E30"
          }
        ]
      },
      {
        id: 'iphone-air',
        category: 'iphone',
        badge: "Gama iPhone 17 • Ultra Delgado",
        title: "iPhone Air (256GB - 512GB)",
        price: 4899000,
        img: IMG_IPHONE_16,
        shortDesc: "El iPhone más delgado de la historia (5.5 mm): diseño ultraligero revolucionario con pantalla ProMotion de 6.6\" y Chip A19.",
        specs: [
          "Chasis ultradelgado de 5.5 mm en aleación de titanio y aluminio aeroespacial",
          "Pantalla OLED Super Retina XDR de 6.6\" con ProMotion 120Hz",
          "Chip A19 + módem 5G diseñado por Apple de ultra bajo consumo",
          "Cámara Fusion de 48 MP con teleobjetivo óptico 2x integrado y frontal de 24 MP"
        ],
        variants: [
          "256 GB - Plata Estelar - $4.899.000",
          "512 GB - Negro Espacial - $5.599.000"
        ],
        colors: [
          {
            "name": "Titanio Plata Estelar",
            "hex": "#E5E6E8"
          },
          {
            "name": "Titanio Negro Espacial",
            "hex": "#2B2C2E"
          },
          {
            "name": "Titanio Azul Cielo",
            "hex": "#A6BCCF"
          },
          {
            "name": "Titanio Oro Claro",
            "hex": "#EBDCC7"
          }
        ]
      },
      {
        id: 'iphone-17',
        category: 'iphone',
        badge: "Gama iPhone 17 (2025/2026)",
        title: "iPhone 17 (128GB - 512GB)",
        price: 4399000,
        img: IMG_IPHONE_16,
        shortDesc: "Por primera vez con pantalla ProMotion de 120Hz en el modelo base, nuevo tamaño de 6.3\", Chip A19 y cámara frontal de 24 MP.",
        specs: [
          "Pantalla Super Retina XDR de 6.3\" con tecnología ProMotion 120Hz Always-On",
          "Chip Apple A19 de 3nm de tercera generación",
          "Sistema de cámara Dual Fusion de 48 MP + cámara selfie de 24 MP",
          "Colores: Verde Salvia, Lavanda, Azul Bruma, Blanco y Negro"
        ],
        variants: [
          "128 GB - $4.399.000",
          "256 GB - $4.899.000",
          "512 GB - $5.599.000"
        ],
        colors: [
          {
            "name": "Verde Salvia",
            "hex": "#8FA691"
          },
          {
            "name": "Lavanda",
            "hex": "#C8BFE7"
          },
          {
            "name": "Azul Bruma",
            "hex": "#8CA8BE"
          },
          {
            "name": "Blanco",
            "hex": "#F5F5F7"
          },
          {
            "name": "Negro",
            "hex": "#262729"
          }
        ]
      },
      {
        id: 'iphone-17e',
        category: 'iphone',
        badge: "Gama iPhone 17 (2026)",
        title: "iPhone 17e (128GB - 256GB)",
        price: 3499000,
        img: IMG_IPHONE_16,
        shortDesc: "El miembro más accesible de la familia 17 con Chip A19, Apple Intelligence completa, Face ID y extraordinaria autonomía.",
        specs: [
          "Pantalla Super Retina XDR OLED de 6.1\" con Dynamic Island",
          "Chip A19 compatible al 100% con Apple Intelligence",
          "Cámara Fusion 2 en 1 de 48 MP con teleobjetivo 2x y USB-C",
          "Batería para todo el día y resistencia al agua IP68"
        ],
        variants: [
          "128 GB - Blanco / Negro - $3.499.000",
          "256 GB - Blanco / Negro - $3.999.000"
        ],
        colors: [
          {
            "name": "Negro Espacial",
            "hex": "#252628"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F4F4F6"
          },
          {
            "name": "Azul Niebla",
            "hex": "#9EB2C2"
          }
        ]
      },
      {
        id: 'iphone-16-pro-max',
        category: 'iphone',
        badge: "Lanzamiento 2024/2025",
        title: "iPhone 16 Pro Max (256GB - 1TB)",
        price: 5699000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Pantalla gigante de 6.9\", chasis de Titanio Grado 5, Chip A18 Pro, Control de Cámara y teleobjetivo tetraprisma 5x.",
        specs: [
          "Pantalla Super Retina XDR 6.9\" con los bordes más finos",
          "Chip A18 Pro de 3nm optimizado para Apple Intelligence",
          "Cámara Fusion 48 MP + Ultra Gran Angular 48 MP + Teleobjetivo 5x",
          "Acabados: Titanio Desierto, Titanio Natural, Blanco y Negro"
        ],
        variants: [
          "256 GB - $5.699.000",
          "512 GB - $6.799.000",
          "1 TB - $7.899.000"
        ],
        colors: [
          {
            "name": "Titanio Desierto",
            "hex": "#C5B29F",
            "img": "https://lh3.googleusercontent.com/aida-public/AB6AXuAXQCduY9KlZvDYMM12SNOKJ-UC7ud1w54GbunUI6a2Q6SQabwiz8Q2kaJBmntthx-YaCV8Wy8kQSKZmqDGQNYE9KcWrlbHdYwS8a_Ik-HauhOP6ewcTQJvWq3bt3UskJGN3TrdEt9BCFmGItcuKAUfBFXsjs8lfmRrz8yRzae409mM-WE221baiPBrvHCkacPhhb7xNklcGToW038Ak9jS7ImnRihPrS4ETqWMiTot3fPVgnVc_FZM"
          },
          {
            "name": "Titanio Natural",
            "hex": "#9B968F",
            "img": "https://lh3.googleusercontent.com/aida-public/AB6AXuC9Vbp8i7NcqJPqqwjnib7N5kojQ12qGEvJgIy1wgV3-32WO0IHIp3LcK4Ii52b8UHFqKq4nvW7NQozR1cqvE9Qi9YJvFMfEglIWYtutmYXcOCAHk7kKQ1fAZlk8G6cnyTsgxyq8-axeHjd0Kz_VsZNFP_I2DfY1IYtOchlgLNey5Za6e4zt0u21jvBsIQptmckP2q5sEk66EL0qAqhSdjjneDIX9ws4Uhh05RrKjuOfyasw9Bl-f51"
          },
          {
            "name": "Titanio Blanco",
            "hex": "#E8E8E6",
            "img": "https://lh3.googleusercontent.com/aida-public/AB6AXuDKpi-7626i_BJoAesODslUPkoHF04It4WQfIRb2gDCzY-XPTt0M4AWO3WivVPvllUKPqKO1qhdw_EkyK6IsQgqWFmrYCyz666iavAdl6p3SM5Rd7J82vr0lZhy3YDHo9sPYN5PQUCyWDPW9pdYh6VzFQp3QVDOIaAfKgJXAz2givYj5_BDYXPsmJsCXvxGgS-JuiYI6ziK3EGAf1dO_3gPjpA3eRj_FrcGJ__DTBAC1ChH96IN4DBt"
          },
          {
            "name": "Titanio Negro",
            "hex": "#343332",
            "img": "https://lh3.googleusercontent.com/aida-public/AB6AXuCMv6ybGEqgj4q7JB0905STGqvKkmeSjkOwJKHIsW3lZQs4t7J9z3Amool_EzZPhTuq47-VhCiR1KPVV_-avHCio8xc3fr8wI60m9tDqXziuhwgWSjPM1LTVzemNhlB7eDtEfWXuEjN91U0oRvU3KQv-a9Q-5xFxWdZlqEEJzeVWzKrhgXeEuRV3YEQMRl6YOAUBssA02c0rygPJNmzDND3-L9BBigYBXR_GsW5GtkuUN7mn8VyrNqi"
          }
        ]
      },
      {
        id: 'iphone-16-pro',
        category: 'iphone',
        badge: "Lanzamiento 2024/2025",
        title: "iPhone 16 Pro (128GB - 1TB)",
        price: 4899000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Chasis de Titanio Grado 5, Chip A18 Pro, botón Control de Cámara táctil y grabación 4K a 120 fps en Dolby Vision.",
        specs: [
          "Pantalla Super Retina XDR 6.3\" ProMotion 120Hz",
          "Chip A18 Pro (GPU de 6 núcleos y Neural Engine de 16 núcleos)",
          "Sistema de cámaras Pro 48 MP + Zoom Óptico 5x tetraprisma",
          "4 micrófonos con calidad de estudio y Mezcla de Audio"
        ],
        variants: [
          "128 GB - $4.899.000",
          "256 GB - $5.399.000",
          "512 GB - $6.399.000",
          "1 TB - $7.499.000"
        ],
        colors: [
          {
            "name": "Titanio Desierto",
            "hex": "#C5B29F",
            "img": "https://lh3.googleusercontent.com/aida-public/AB6AXuAXQCduY9KlZvDYMM12SNOKJ-UC7ud1w54GbunUI6a2Q6SQabwiz8Q2kaJBmntthx-YaCV8Wy8kQSKZmqDGQNYE9KcWrlbHdYwS8a_Ik-HauhOP6ewcTQJvWq3bt3UskJGN3TrdEt9BCFmGItcuKAUfBFXsjs8lfmRrz8yRzae409mM-WE221baiPBrvHCkacPhhb7xNklcGToW038Ak9jS7ImnRihPrS4ETqWMiTot3fPVgnVc_FZM"
          },
          {
            "name": "Titanio Natural",
            "hex": "#9B968F",
            "img": "https://lh3.googleusercontent.com/aida-public/AB6AXuC9Vbp8i7NcqJPqqwjnib7N5kojQ12qGEvJgIy1wgV3-32WO0IHIp3LcK4Ii52b8UHFqKq4nvW7NQozR1cqvE9Qi9YJvFMfEglIWYtutmYXcOCAHk7kKQ1fAZlk8G6cnyTsgxyq8-axeHjd0Kz_VsZNFP_I2DfY1IYtOchlgLNey5Za6e4zt0u21jvBsIQptmckP2q5sEk66EL0qAqhSdjjneDIX9ws4Uhh05RrKjuOfyasw9Bl-f51"
          },
          {
            "name": "Titanio Blanco",
            "hex": "#E8E8E6",
            "img": "https://lh3.googleusercontent.com/aida-public/AB6AXuDKpi-7626i_BJoAesODslUPkoHF04It4WQfIRb2gDCzY-XPTt0M4AWO3WivVPvllUKPqKO1qhdw_EkyK6IsQgqWFmrYCyz666iavAdl6p3SM5Rd7J82vr0lZhy3YDHo9sPYN5PQUCyWDPW9pdYh6VzFQp3QVDOIaAfKgJXAz2givYj5_BDYXPsmJsCXvxGgS-JuiYI6ziK3EGAf1dO_3gPjpA3eRj_FrcGJ__DTBAC1ChH96IN4DBt"
          },
          {
            "name": "Titanio Negro",
            "hex": "#343332",
            "img": "https://lh3.googleusercontent.com/aida-public/AB6AXuCMv6ybGEqgj4q7JB0905STGqvKkmeSjkOwJKHIsW3lZQs4t7J9z3Amool_EzZPhTuq47-VhCiR1KPVV_-avHCio8xc3fr8wI60m9tDqXziuhwgWSjPM1LTVzemNhlB7eDtEfWXuEjN91U0oRvU3KQv-a9Q-5xFxWdZlqEEJzeVWzKrhgXeEuRV3YEQMRl6YOAUBssA02c0rygPJNmzDND3-L9BBigYBXR_GsW5GtkuUN7mn8VyrNqi"
          }
        ]
      },
      {
        id: 'iphone-16-plus',
        category: 'iphone',
        badge: "Lanzamiento 2024/2025",
        title: "iPhone 16 Plus (128GB - 512GB)",
        price: 4399000,
        img: IMG_IPHONE_16,
        shortDesc: "Gran pantalla de 6.7 pulgadas con batería colosal, Chip A18, Botón de Acción y nuevo Control de Cámara lateral.",
        specs: [
          "Pantalla Super Retina XDR de 6.7\" hasta 2000 nits en exteriores",
          "Chip A18 con salto de dos generaciones para Apple Intelligence",
          "Cámara Fusion de 48 MP + Fotografía Macro y Espacial",
          "Hasta 27 horas de reproducción de video"
        ],
        variants: [
          "128 GB - $4.399.000",
          "256 GB - $4.899.000",
          "512 GB - $5.599.000"
        ],
        colors: [
          {
            "name": "Ultramarino",
            "hex": "#6374B6"
          },
          {
            "name": "Verde Azulado",
            "hex": "#82ADAA"
          },
          {
            "name": "Rosa",
            "hex": "#E6A8C5"
          },
          {
            "name": "Blanco",
            "hex": "#F4F4F4"
          },
          {
            "name": "Negro",
            "hex": "#2C2D30"
          }
        ]
      },
      {
        id: 'iphone-16',
        category: 'iphone',
        badge: "Lanzamiento 2024/2025",
        title: "iPhone 16 (128GB - 512GB)",
        price: 3999000,
        img: IMG_IPHONE_16,
        shortDesc: "Diseñado para Apple Intelligence con Chip A18, Botón de Acción personalizable, Control de Cámara y colores vibrantes.",
        specs: [
          "Pantalla Super Retina XDR de 6.1\" con Ceramic Shield",
          "Chip A18 de alto rendimiento y eficiencia energética",
          "Cámara Fusion de 48 MP con teleobjetivo 2x de calidad óptica",
          "Colores: Ultramarino, Verde Azulado, Rosa, Blanco y Negro"
        ],
        variants: [
          "128 GB - $3.999.000",
          "256 GB - $4.499.000",
          "512 GB - $5.199.000"
        ],
        colors: [
          {
            "name": "Ultramarino",
            "hex": "#6374B6"
          },
          {
            "name": "Verde Azulado",
            "hex": "#82ADAA"
          },
          {
            "name": "Rosa",
            "hex": "#E6A8C5"
          },
          {
            "name": "Blanco",
            "hex": "#F4F4F4"
          },
          {
            "name": "Negro",
            "hex": "#2C2D30"
          }
        ]
      },
      {
        id: 'iphone-16e',
        category: 'iphone',
        badge: "Lanzamiento 2025 • Chip A18",
        title: "iPhone 16e (128GB - 512GB)",
        price: 2999000,
        img: IMG_IPHONE_16,
        shortDesc: "Potencia del Chip A18 y Apple Intelligence a un precio extraordinario, con pantalla OLED de 6.1\", Face ID, Botón de Acción y módem Apple C1.",
        specs: [
          "Pantalla Super Retina XDR OLED de 6.1\" de borde a borde con Face ID",
          "Chip A18 + Primer módem celular Apple C1 con la mejor batería en 6.1\"",
          "Sistema de cámara 2 en 1 Fusion de 48 MP con teleobjetivo 2x integrado",
          "Botón de Acción, puerto USB-C y emergencia SOS vía satélite"
        ],
        variants: [
          "128 GB - Negro Mate / Blanco - $2.999.000",
          "256 GB - $3.499.000",
          "512 GB - $4.199.000"
        ],
        colors: [
          {
            "name": "Negro Mate",
            "hex": "#28282B"
          },
          {
            "name": "Blanco Mate",
            "hex": "#F5F5F7"
          }
        ]
      },
      {
        id: 'iphone-15-pro-max',
        category: 'iphone',
        badge: "Serie iPhone 15 (2023)",
        title: "iPhone 15 Pro Max (256GB - 1TB)",
        price: 4999000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Forjado en titanio aeroespacial con el Chip A17 Pro, conector USB-C con velocidad USB 3 y zoom óptico 5x.",
        specs: [
          "Pantalla Super Retina XDR 6.7\" ProMotion 120Hz Always-On",
          "Chip A17 Pro de 3nm compatible con Apple Intelligence",
          "Cámara principal 48 MP con teleobjetivo tetraprisma 5x (120 mm)",
          "Botón de Acción personalizable y chasis de Titanio Grado 5"
        ],
        variants: [
          "256 GB - $4.999.000",
          "512 GB - $5.799.000",
          "1 TB - $6.599.000"
        ],
        colors: [
          {
            "name": "Titanio Natural",
            "hex": "#9A958D"
          },
          {
            "name": "Titanio Azul",
            "hex": "#3D4552"
          },
          {
            "name": "Titanio Blanco",
            "hex": "#F2F1ED"
          },
          {
            "name": "Titanio Negro",
            "hex": "#3E3F41"
          }
        ]
      },
      {
        id: 'iphone-15-pro',
        category: 'iphone',
        badge: "Serie iPhone 15 (2023)",
        title: "iPhone 15 Pro (128GB - 512GB)",
        price: 4299000,
        img: IMG_IPHONE_PRO,
        shortDesc: "El Pro más ligero en titanio aeroespacial de 6.1\", con Botón de Acción, Chip A17 Pro y puerto USB-C 3.0.",
        specs: [
          "Pantalla Super Retina XDR 6.1\" ProMotion 120Hz con Dynamic Island",
          "Chip A17 Pro compatible con Apple Intelligence y juegos de consola",
          "Cámara Pro de 48 MP con 7 distancias focales y zoom óptico 3x",
          "Conector USB-C con transferencia de hasta 10 Gb/s"
        ],
        variants: [
          "128 GB - $4.299.000",
          "256 GB - $4.799.000",
          "512 GB - $5.399.000"
        ],
        colors: [
          {
            "name": "Titanio Natural",
            "hex": "#9A958D"
          },
          {
            "name": "Titanio Azul",
            "hex": "#3D4552"
          },
          {
            "name": "Titanio Blanco",
            "hex": "#F2F1ED"
          },
          {
            "name": "Titanio Negro",
            "hex": "#3E3F41"
          }
        ]
      },
      {
        id: 'iphone-15-plus',
        category: 'iphone',
        badge: "Serie iPhone 15 (2023)",
        title: "iPhone 15 Plus (128GB - 256GB)",
        price: 3699000,
        img: IMG_IPHONE_16,
        shortDesc: "Gran pantalla de 6.7 pulgadas con Dynamic Island, cámara de 48 MP, vidrio con infusión de color y enorme batería.",
        specs: [
          "Pantalla Super Retina XDR de 6.7\" hasta 2000 nits",
          "Chip A16 Bionic de 6 núcleos de alta eficiencia",
          "Cámara gran angular de 48 MP con teleobjetivo 2x de calidad óptica",
          "Puerto USB-C y hasta 26 horas de reproducción de video"
        ],
        variants: [
          "128 GB - $3.699.000",
          "256 GB - $4.199.000"
        ],
        colors: [
          {
            "name": "Rosa",
            "hex": "#EBD3D4"
          },
          {
            "name": "Amarillo",
            "hex": "#F5EFC9"
          },
          {
            "name": "Verde",
            "hex": "#D5DFD0"
          },
          {
            "name": "Azul",
            "hex": "#D6E1E8"
          },
          {
            "name": "Negro",
            "hex": "#3C3D3A"
          }
        ]
      },
      {
        id: 'iphone-15',
        category: 'iphone',
        badge: "Serie iPhone 15 (2023)",
        title: "iPhone 15 (128GB - 256GB)",
        price: 3299000,
        img: IMG_IPHONE_16,
        shortDesc: "Dynamic Island, cámara principal de 48 MP con retratos de última generación, Chip A16 Bionic y conector USB-C.",
        specs: [
          "Pantalla Super Retina XDR de 6.1\" con Dynamic Island",
          "Chip A16 Bionic ultrarrápido",
          "Vidrio trasero mate con infusión de color y bordes contorneados",
          "Colores: Negro, Azul, Verde, Amarillo y Rosa"
        ],
        variants: [
          "128 GB - $3.299.000",
          "256 GB - $3.799.000"
        ],
        colors: [
          {
            "name": "Rosa",
            "hex": "#EBD3D4"
          },
          {
            "name": "Amarillo",
            "hex": "#F5EFC9"
          },
          {
            "name": "Verde",
            "hex": "#D5DFD0"
          },
          {
            "name": "Azul",
            "hex": "#D6E1E8"
          },
          {
            "name": "Negro",
            "hex": "#3C3D3A"
          }
        ]
      },
      {
        id: 'iphone-14-pro-max',
        category: 'iphone',
        badge: "Lanzamiento 2022",
        title: "iPhone 14 Pro Max (128GB - 512GB)",
        price: 3999000,
        img: IMG_IPHONE_PRO,
        shortDesc: "El debut de Dynamic Island y la pantalla siempre activa en 6.7\", con cámara Pro de 48 MP y acero inoxidable.",
        specs: [
          "Pantalla Super Retina XDR de 6.7\" ProMotion Always-On",
          "Chip A16 Bionic de 4 nanómetros",
          "Cámara Pro de 48 MP con sensor quad-pixel y Photonic Engine",
          "Detección de Choques y Emergencia SOS vía satélite"
        ],
        variants: [
          "128 GB - $3.999.000",
          "256 GB - $4.499.000",
          "512 GB - $4.999.000"
        ],
        colors: [
          {
            "name": "Morado Oscuro",
            "hex": "#594F63"
          },
          {
            "name": "Oro",
            "hex": "#F4E8CE"
          },
          {
            "name": "Plata",
            "hex": "#F0F2F2"
          },
          {
            "name": "Negro Espacial",
            "hex": "#403E3D"
          }
        ]
      },
      {
        id: 'iphone-14-pro',
        category: 'iphone',
        badge: "Lanzamiento 2022",
        title: "iPhone 14 Pro (128GB - 256GB)",
        price: 3499000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Dynamic Island interactiva en 6.1\", cámara principal de 48 MP ProRAW y grabación Modo Cine en 4K HDR.",
        specs: [
          "Pantalla Super Retina XDR 6.1\" ProMotion 120Hz Always-On",
          "Chip A16 Bionic con GPU de 5 núcleos",
          "Triple cámara Pro de 48 MP + Teleobjetivo 3x + Escáner LiDAR",
          "Acabados: Morado Oscuro, Oro, Plata y Negro Espacial"
        ],
        variants: [
          "128 GB - $3.499.000",
          "256 GB - $3.899.000"
        ],
        colors: [
          {
            "name": "Morado Oscuro",
            "hex": "#594F63"
          },
          {
            "name": "Oro",
            "hex": "#F4E8CE"
          },
          {
            "name": "Plata",
            "hex": "#F0F2F2"
          },
          {
            "name": "Negro Espacial",
            "hex": "#403E3D"
          }
        ]
      },
      {
        id: 'iphone-14-plus',
        category: 'iphone',
        badge: "Lanzamiento 2022",
        title: "iPhone 14 Plus (128GB - 256GB)",
        price: 2899000,
        img: IMG_IPHONE_16,
        shortDesc: "Pantalla grande de 6.7 pulgadas en un cuerpo de aluminio ligero con modo Acción y batería para todo el día.",
        specs: [
          "Pantalla Super Retina XDR OLED de 6.7\"",
          "Chip A15 Bionic con GPU de 5 núcleos",
          "Cámara dual avanzada con Photonic Engine y Modo Acción",
          "Hasta 26 horas de reproducción de video"
        ],
        variants: [
          "128 GB - $2.899.000",
          "256 GB - $3.299.000"
        ],
        colors: [
          {
            "name": "Azul",
            "hex": "#A0B4C7"
          },
          {
            "name": "Morado",
            "hex": "#E5DDEA"
          },
          {
            "name": "Amarillo",
            "hex": "#F9E479"
          },
          {
            "name": "Medianoche",
            "hex": "#222930"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#FAF6F2"
          },
          {
            "name": "(PRODUCT)RED",
            "hex": "#FC0324"
          }
        ]
      },
      {
        id: 'iphone-14',
        category: 'iphone',
        badge: "Lanzamiento 2022",
        title: "iPhone 14 (128GB - 256GB)",
        price: 2599000,
        img: IMG_IPHONE_16,
        shortDesc: "Equilibrio ideal de tamaño de 6.1\", cámaras mejoradas en baja luz con Photonic Engine y Detección de Choques.",
        specs: [
          "Pantalla Super Retina XDR de 6.1\" OLED con Ceramic Shield",
          "Chip A15 Bionic con GPU de 5 núcleos",
          "Cámara dual de 12 MP con Modo Cine en 4K Dolby Vision",
          "Conectividad 5G y accesorios magnéticos MagSafe"
        ],
        variants: [
          "128 GB - $2.599.000",
          "256 GB - $2.999.000"
        ],
        colors: [
          {
            "name": "Azul",
            "hex": "#A0B4C7"
          },
          {
            "name": "Morado",
            "hex": "#E5DDEA"
          },
          {
            "name": "Amarillo",
            "hex": "#F9E479"
          },
          {
            "name": "Medianoche",
            "hex": "#222930"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#FAF6F2"
          },
          {
            "name": "(PRODUCT)RED",
            "hex": "#FC0324"
          }
        ]
      },
      {
        id: 'iphone-se-3',
        category: 'iphone',
        badge: "Lanzamiento 2022 • Touch ID",
        title: "iPhone SE (3.ª generación - 2022)",
        price: 1599000,
        img: IMG_IPHONE_16,
        shortDesc: "El clásico botón de inicio con Touch ID potenciado con el Chip A15 Bionic del iPhone 13 y conectividad 5G.",
        specs: [
          "Pantalla Retina HD de 4.7\" compacta y cómoda en mano",
          "Chip A15 Bionic de 6 núcleos con conectividad 5G",
          "Botón de inicio con sensor de huella Touch ID seguro",
          "Cámara de 12 MP con Deep Fusion, HDR Inteligente 4 y Estilos Fotográficos"
        ],
        variants: [
          "64 GB - Medianoche / Blanco Estelar / (PRODUCT)RED - $1.599.000",
          "128 GB - $1.799.000"
        ],
        colors: [
          {
            "name": "Medianoche",
            "hex": "#232A31"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F9F3EE"
          },
          {
            "name": "(PRODUCT)RED",
            "hex": "#BF0013"
          }
        ]
      },
      {
        id: 'iphone-13-pro-max',
        category: 'iphone',
        badge: "Serie iPhone 13 (2021)",
        title: "iPhone 13 Pro Max (128GB - 256GB)",
        price: 3299000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Legendario por su batería y fluidez: pantalla ProMotion de 120Hz de 6.7\", fotografía macro y teleobjetivo 3x.",
        specs: [
          "Pantalla Super Retina XDR de 6.7\" con ProMotion de 120Hz",
          "Chip A15 Bionic con GPU de 5 núcleos",
          "Sistema de cámaras Pro con Macro, Teleobjetivo 3x y LiDAR",
          "Chasis de acero inoxidable quirúrgico y Ceramic Shield"
        ],
        variants: [
          "128 GB - $3.299.000",
          "256 GB - $3.699.000"
        ],
        colors: [
          {
            "name": "Azul Sierra",
            "hex": "#A7C1D9"
          },
          {
            "name": "Verde Alpino",
            "hex": "#576856"
          },
          {
            "name": "Grafito",
            "hex": "#54524F"
          },
          {
            "name": "Oro",
            "hex": "#FAE7CF"
          },
          {
            "name": "Plata",
            "hex": "#F1F2ED"
          }
        ]
      },
      {
        id: 'iphone-13-pro',
        category: 'iphone',
        badge: "Serie iPhone 13 (2021)",
        title: "iPhone 13 Pro (128GB - 256GB)",
        price: 2899000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Pantalla ProMotion de 120Hz en 6.1\", triple cámara profesional con grabación ProRes y fotografía macro.",
        specs: [
          "Pantalla Super Retina XDR de 6.1\" ProMotion 120Hz",
          "Chip A15 Bionic con GPU de 5 núcleos",
          "Grabación de video ProRes y Modo Cine con enfoque dinámico",
          "Acabados: Azul Sierra, Verde Alpino, Grafito, Oro y Plata"
        ],
        variants: [
          "128 GB - $2.899.000",
          "256 GB - $3.299.000"
        ],
        colors: [
          {
            "name": "Azul Sierra",
            "hex": "#A7C1D9"
          },
          {
            "name": "Verde Alpino",
            "hex": "#576856"
          },
          {
            "name": "Grafito",
            "hex": "#54524F"
          },
          {
            "name": "Oro",
            "hex": "#FAE7CF"
          },
          {
            "name": "Plata",
            "hex": "#F1F2ED"
          }
        ]
      },
      {
        id: 'iphone-13',
        category: 'iphone',
        badge: "Serie iPhone 13 (2021)",
        title: "iPhone 13 (128GB - 256GB)",
        price: 2199000,
        img: IMG_IPHONE_16,
        shortDesc: "Uno de los iPhones más populares de la historia: cámara dual en diagonal con Sensor-Shift OIS y gran autonomía.",
        specs: [
          "Pantalla Super Retina XDR de 6.1\" OLED brillante",
          "Chip A15 Bionic rápido y eficiente con 5G",
          "Cámara dual de 12 MP con estabilización por desplazamiento de sensor",
          "Modo Cine 1080p y compatibilidad total con MagSafe"
        ],
        variants: [
          "128 GB - $2.199.000",
          "256 GB - $2.599.000"
        ],
        colors: [
          {
            "name": "Rosa",
            "hex": "#FADDD7"
          },
          {
            "name": "Azul",
            "hex": "#276787"
          },
          {
            "name": "Medianoche",
            "hex": "#232A31"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F9F3EE"
          },
          {
            "name": "Verde",
            "hex": "#394C38"
          },
          {
            "name": "(PRODUCT)RED",
            "hex": "#BF0013"
          }
        ]
      },
      {
        id: 'iphone-13-mini',
        category: 'iphone',
        badge: "Serie iPhone 13 (2021)",
        title: "iPhone 13 mini (128GB - 256GB)",
        price: 1999000,
        img: IMG_IPHONE_16,
        shortDesc: "El último mini de Apple: toda la potencia del Chip A15 Bionic y pantalla OLED en un tamaño compacto de 5.4\".",
        specs: [
          "Pantalla Super Retina XDR de 5.4\" OLED de borde a borde",
          "Chip A15 Bionic idéntico al iPhone 13",
          "Cámara dual con Modo Cine y Modo Noche",
          "Ultrahoja de 140 gramos con resistencia IP68 y MagSafe"
        ],
        variants: [
          "128 GB - $1.999.000",
          "256 GB - $2.399.000"
        ],
        colors: [
          {
            "name": "Rosa",
            "hex": "#FADDD7"
          },
          {
            "name": "Azul",
            "hex": "#276787"
          },
          {
            "name": "Medianoche",
            "hex": "#232A31"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F9F3EE"
          },
          {
            "name": "Verde",
            "hex": "#394C38"
          },
          {
            "name": "(PRODUCT)RED",
            "hex": "#BF0013"
          }
        ]
      },
      {
        id: 'iphone-12-pro-max',
        category: 'iphone',
        badge: "Lanzamiento 2020",
        title: "iPhone 12 Pro Max (128GB - 256GB)",
        price: 2499000,
        img: IMG_IPHONE_PRO,
        shortDesc: "El primer Pro Max con 5G, bordes planos en acero inoxidable, pantalla de 6.7\" y escáner LiDAR.",
        specs: [
          "Pantalla Super Retina XDR de 6.7\" OLED",
          "Chip A14 Bionic (primer chip de 5 nanómetros)",
          "Triple cámara Pro con zoom óptico 2.5x y Apple ProRAW",
          "Tecnología MagSafe y frente de Ceramic Shield"
        ],
        variants: [
          "128 GB - $2.499.000",
          "256 GB - $2.799.000"
        ],
        colors: [
          {
            "name": "Azul Pacífico",
            "hex": "#2D4E5C"
          },
          {
            "name": "Grafito",
            "hex": "#52514F"
          },
          {
            "name": "Oro",
            "hex": "#F9E5C9"
          },
          {
            "name": "Plata",
            "hex": "#F1F2ED"
          }
        ]
      },
      {
        id: 'iphone-12-pro',
        category: 'iphone',
        badge: "Lanzamiento 2020",
        title: "iPhone 12 Pro (128GB - 256GB)",
        price: 2199000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Diseño en acero inoxidable quirúrgico de 6.1\", triple cámara con sensor LiDAR y grabación HDR en Dolby Vision.",
        specs: [
          "Pantalla Super Retina XDR de 6.1\" OLED",
          "Chip A14 Bionic con conectividad 5G",
          "Triple cámara de 12 MP con retratos en Modo Noche asistidos por LiDAR",
          "Acabados: Azul Pacífico, Grafito, Oro y Plata"
        ],
        variants: [
          "128 GB - $2.199.000",
          "256 GB - $2.499.000"
        ],
        colors: [
          {
            "name": "Azul Pacífico",
            "hex": "#2D4E5C"
          },
          {
            "name": "Grafito",
            "hex": "#52514F"
          },
          {
            "name": "Oro",
            "hex": "#F9E5C9"
          },
          {
            "name": "Plata",
            "hex": "#F1F2ED"
          }
        ]
      },
      {
        id: 'iphone-12',
        category: 'iphone',
        badge: "Lanzamiento 2020",
        title: "iPhone 12 (64GB - 128GB)",
        price: 1699000,
        img: IMG_IPHONE_16,
        shortDesc: "Pionero del diseño de bordes planos con pantalla OLED Super Retina XDR de 6.1\", 5G y accesorios MagSafe.",
        specs: [
          "Pantalla Super Retina XDR de 6.1\" OLED con Ceramic Shield",
          "Chip A14 Bionic de alto desempeño",
          "Cámara dual de 12 MP con Modo Noche en ultra gran angular y frontal",
          "Carga inalámbrica magnética MagSafe"
        ],
        variants: [
          "64 GB - $1.699.000",
          "128 GB - $1.899.000"
        ],
        colors: [
          {
            "name": "Negro",
            "hex": "#201D24"
          },
          {
            "name": "Blanco",
            "hex": "#F6F2EF"
          },
          {
            "name": "Azul",
            "hex": "#043458"
          },
          {
            "name": "Verde",
            "hex": "#D8EFD5"
          },
          {
            "name": "Morado",
            "hex": "#B7AFE6"
          },
          {
            "name": "(PRODUCT)RED",
            "hex": "#E23636"
          }
        ]
      },
      {
        id: 'iphone-12-mini',
        category: 'iphone',
        badge: "Lanzamiento 2020",
        title: "iPhone 12 mini (64GB - 128GB)",
        price: 1499000,
        img: IMG_IPHONE_16,
        shortDesc: "Compacto de 5.4 pulgadas con pantalla OLED de borde a borde, conectividad 5G, MagSafe y Chip A14 Bionic.",
        specs: [
          "Pantalla Super Retina XDR de 5.4\" OLED",
          "Chip A14 Bionic con Neural Engine de 16 núcleos",
          "Cámara dual de 12 MP con grabación 4K Dolby Vision",
          "Resistencia al agua IP68 y Ceramic Shield"
        ],
        variants: [
          "64 GB - $1.499.000",
          "128 GB - $1.699.000"
        ],
        colors: [
          {
            "name": "Negro",
            "hex": "#201D24"
          },
          {
            "name": "Blanco",
            "hex": "#F6F2EF"
          },
          {
            "name": "Azul",
            "hex": "#043458"
          },
          {
            "name": "Verde",
            "hex": "#D8EFD5"
          },
          {
            "name": "Morado",
            "hex": "#B7AFE6"
          },
          {
            "name": "(PRODUCT)RED",
            "hex": "#E23636"
          }
        ]
      },
      {
        id: 'iphone-se-2',
        category: 'iphone',
        badge: "Lanzamiento 2020 • Touch ID",
        title: "iPhone SE (2.ª generación - 2020)",
        price: 1099000,
        img: IMG_IPHONE_16,
        shortDesc: "El diseño clásico de 4.7 pulgadas con botón Touch ID y el corazón del iPhone 11 Pro (Chip A13 Bionic) al precio más económico.",
        specs: [
          "Pantalla Retina HD de 4.7\" con True Tone y Haptic Touch",
          "Chip A13 Bionic de 64 bits con Neural Engine de 3.ª generación",
          "Botón de inicio de cristal de zafiro con Touch ID",
          "Modo Retrato con control de profundidad, carga inalámbrica Qi y resistencia IP67"
        ],
        variants: [
          "64 GB - Negro / Blanco / (PRODUCT)RED - $1.099.000",
          "128 GB - $1.249.000"
        ],
        colors: [
          {
            "name": "Negro",
            "hex": "#1F2020"
          },
          {
            "name": "Blanco",
            "hex": "#F9F6EF"
          },
          {
            "name": "(PRODUCT)RED",
            "hex": "#BA0C2E"
          }
        ]
      },
      {
        id: 'iphone-11-pro-max',
        category: 'iphone',
        badge: "Serie iPhone 11 (2019)",
        title: "iPhone 11 Pro Max (64GB - 256GB)",
        price: 1899000,
        img: IMG_IPHONE_PRO,
        shortDesc: "El primer Pro Max de Apple con triple cámara de 12 MP, pantalla OLED de 6.5\" y vidrio mate texturizado.",
        specs: [
          "Pantalla Super Retina XDR de 6.5\" OLED",
          "Chip A13 Bionic con motor neuronal de 8 núcleos",
          "Triple cámara: Ultra Gran Angular, Gran Angular y Teleobjetivo 2x",
          "Acero inoxidable quirúrgico y resistencia al agua IP68 (4 metros)"
        ],
        variants: [
          "64 GB - Verde Medianoche / Gris Espacial / Oro / Plata - $1.899.000",
          "256 GB - $2.199.000"
        ],
        colors: [
          {
            "name": "Verde Medianoche",
            "hex": "#4E5851"
          },
          {
            "name": "Gris Espacial",
            "hex": "#535150"
          },
          {
            "name": "Plata",
            "hex": "#EBEEF0"
          },
          {
            "name": "Oro",
            "hex": "#F5E0C8"
          }
        ]
      },
      {
        id: 'iphone-11-pro',
        category: 'iphone',
        badge: "Serie iPhone 11 (2019)",
        title: "iPhone 11 Pro (64GB - 256GB)",
        price: 1699000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Formato Pro compacto de 5.8 pulgadas con pantalla Super Retina XDR OLED, acero inoxidable y triple cámara.",
        specs: [
          "Pantalla Super Retina XDR de 5.8\" OLED con HDR10 y Dolby Vision",
          "Chip A13 Bionic de alto rendimiento",
          "Sistema de triple cámara de 12 MP con Modo Noche y Deep Fusion",
          "Face ID rápido y grabación 4K a 60 fps en todas las cámaras"
        ],
        variants: [
          "64 GB - $1.699.000",
          "256 GB - $1.999.000"
        ],
        colors: [
          {
            "name": "Verde Medianoche",
            "hex": "#4E5851"
          },
          {
            "name": "Gris Espacial",
            "hex": "#535150"
          },
          {
            "name": "Plata",
            "hex": "#EBEEF0"
          },
          {
            "name": "Oro",
            "hex": "#F5E0C8"
          }
        ]
      },
      {
        id: 'iphone-11',
        category: 'iphone',
        badge: "Serie iPhone 11 (2019)",
        title: "iPhone 11 (64GB - 128GB)",
        price: 1349000,
        img: IMG_IPHONE_16,
        shortDesc: "Clásico imbatible: pantalla Liquid Retina de 6.1\", cámara dual con Ultra Gran Angular y Modo Noche, Face ID y Chip A13 Bionic.",
        specs: [
          "Pantalla Liquid Retina HD de 6.1\" con True Tone",
          "Chip A13 Bionic fluido y confiable en iOS",
          "Cámara dual de 12 MP (Gran Angular y Ultra Gran Angular 120°)",
          "Colores: Negro, Blanco, Morado, Verde, Amarillo y (PRODUCT)RED"
        ],
        variants: [
          "64 GB - $1.349.000",
          "128 GB - $1.549.000"
        ],
        colors: [
          {
            "name": "Negro",
            "hex": "#1F2020"
          },
          {
            "name": "Blanco",
            "hex": "#F9F6EF"
          },
          {
            "name": "Verde",
            "hex": "#ADE0CD"
          },
          {
            "name": "Amarillo",
            "hex": "#FFE681"
          },
          {
            "name": "Morado",
            "hex": "#D1CDDA"
          },
          {
            "name": "(PRODUCT)RED",
            "hex": "#BA0C2E"
          }
        ]
      },
      {
        id: 'macbook-pro-m5',
        category: 'mac',
        badge: "Nuevo 2026 • Chip M5",
        title: "MacBook Pro 14\" y 16\" (M5 / M5 Pro / M5 Max)",
        price: 8999000,
        img: IMG_MACBOOK,
        shortDesc: "La estación de trabajo portátil definitiva 2026: arquitectura de 2nm, Thunderbolt 5 de 120 Gb/s y hasta 24 horas de batería.",
        specs: [
          "Chips Apple M5, M5 Pro y M5 Max con Neural Engine cuántico de 32 núcleos",
          "Pantalla Liquid Retina XDR con opción Nano-Texturizada antirreflejo",
          "Puertos Thunderbolt 5, HDMI 2.1 (8K), lector SDXC y MagSafe 3",
          "Hasta 128 GB de memoria unificada y Wi-Fi 7 ultrarrápido"
        ],
        variants: [
          "14\" M5 (16GB/512GB) - $8.999.000",
          "14\" M5 Pro (24GB/1TB) - $10.499.000",
          "16\" M5 Max (48GB/1TB) - $15.999.000"
        ],
        colors: [
          {
            "name": "Negro Espacial",
            "hex": "#2E3033"
          },
          {
            "name": "Plata",
            "hex": "#E3E4E6"
          }
        ]
      },
      {
        id: 'macbook-air-m5',
        category: 'mac',
        badge: "Nuevo 2026 • Ultraligera",
        title: "MacBook Air 13\" y 15\" (Chip M5)",
        price: 5899000,
        img: IMG_MACBOOK,
        shortDesc: "La laptop más amada del mundo ahora con Chip M5, cámara Center Stage de 12 MP, 16GB de RAM base y hasta 20 horas de autonomía.",
        specs: [
          "Chip Apple M5 de 10 núcleos con aceleración de IA para Apple Intelligence 3.0",
          "16 GB de memoria unificada de serie en todos los modelos",
          "Soporte nativo para dos monitores externos 6K con la tapa abierta",
          "Colores: Medianoche, Blanco Estelar, Azul Cielo y Plata"
        ],
        variants: [
          "13\" M5 (16GB/256GB) - $5.899.000",
          "13\" M5 (16GB/512GB) - $6.899.000",
          "15\" M5 (16GB/512GB) - $7.799.000"
        ],
        colors: [
          {
            "name": "Medianoche",
            "hex": "#1C2331"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F3EFE0"
          },
          {
            "name": "Azul Cielo",
            "hex": "#A8BDD4"
          },
          {
            "name": "Plata",
            "hex": "#E3E4E6"
          }
        ]
      },
      {
        id: 'macbook-pro-m4',
        category: 'mac',
        badge: "Potencia Pro M4",
        title: "MacBook Pro 14\" y 16\" (M4 / M4 Pro / M4 Max)",
        price: 7999000,
        img: IMG_MACBOOK,
        shortDesc: "Rendimiento profesional extraordinario con conectividad Thunderbolt 5, cámara 12MP Center Stage y batería de 24 horas.",
        specs: [
          "Chip Apple M4, M4 Pro o M4 Max de hasta 16 núcleos de CPU y 40 de GPU",
          "Brillo SDR de hasta 1000 nits en exteriores y 1600 nits HDR",
          "3 puertos Thunderbolt 5, HDMI, ranura SDXC y carga rápida MagSafe 3",
          "Acabados: Negro Espacial (Space Black) y Plata"
        ],
        variants: [
          "14\" M4 (16GB/512GB) - $7.999.000",
          "14\" M4 Pro (24GB/512GB) - $9.699.000",
          "16\" M4 Max (36GB/1TB) - $14.499.000"
        ],
        colors: [
          {
            "name": "Negro Espacial",
            "hex": "#2E3033"
          },
          {
            "name": "Plata",
            "hex": "#E3E4E6"
          }
        ]
      },
      {
        id: 'macbook-air-m4',
        category: 'mac',
        badge: "Best Seller Portátil",
        title: "MacBook Air 13\" y 15\" (Chip M4)",
        price: 5199000,
        img: IMG_MACBOOK,
        shortDesc: "Diseño silencioso sin ventilador con chip M4, 16 GB de memoria RAM base y potencia sobrada para universidad y trabajo.",
        specs: [
          "Chip Apple M4 de 10 núcleos CPU y 10 núcleos GPU",
          "Pantalla Liquid Retina de 13.6\" o 15.3\" con 500 nits de brillo",
          "Cámara 12MP Center Stage con Vista Cenital de escritorio",
          "Batería de hasta 18 horas y carga MagSafe 3"
        ],
        variants: [
          "13\" M4 (16GB/256GB) - $5.199.000",
          "13\" M4 (16GB/512GB) - $6.199.000",
          "15\" M4 (16GB/512GB) - $6.999.000"
        ],
        colors: [
          {
            "name": "Medianoche",
            "hex": "#1C2331"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F3EFE0"
          },
          {
            "name": "Gris Espacial",
            "hex": "#535150"
          },
          {
            "name": "Plata",
            "hex": "#E3E4E6"
          }
        ]
      },
      {
        id: 'imac-24-m4',
        category: 'mac',
        badge: "Todo en Uno 4.5K",
        title: "iMac 24\" Pantalla Retina 4.5K (Chip M4)",
        price: 6699000,
        img: IMG_MACBOOK,
        shortDesc: "El todo en uno definitivo con chip M4, 16 GB de RAM base, opción de vidrio nano-texturizado y accesorios USB-C a juego.",
        specs: [
          "Pantalla Retina 4.5K de 24\" con opción Nano-Texturizada antirreflejo",
          "Chip Apple M4 y cámara 12MP Center Stage con Encuadre Centrado",
          "Incluye Magic Keyboard con Touch ID y Magic Mouse con puerto USB-C",
          "Hasta 4 puertos Thunderbolt 4 y Gigabit Ethernet"
        ],
        variants: [
          "M4 8-GPU (16GB/256GB) - $6.699.000",
          "M4 10-GPU (16GB/512GB) - $7.899.000",
          "M4 (24GB/1TB) - $9.199.000"
        ],
        colors: [
          {
            "name": "Azul Océano",
            "hex": "#456987"
          },
          {
            "name": "Verde Menta",
            "hex": "#638977"
          },
          {
            "name": "Rosa Suave",
            "hex": "#B86877"
          },
          {
            "name": "Plata Clásica",
            "hex": "#DCDFE3"
          },
          {
            "name": "Amarillo",
            "hex": "#DEB340"
          },
          {
            "name": "Naranja",
            "hex": "#D97543"
          },
          {
            "name": "Morado",
            "hex": "#776E94"
          }
        ]
      },
      {
        id: 'mac-mini-m4',
        category: 'mac',
        badge: "Rediseño Ultracompacto",
        title: "Mac mini (Chip M4 y M4 Pro)",
        price: 2999000,
        img: IMG_MACBOOK,
        shortDesc: "Increíblemente pequeño (12.7 x 12.7 cm) y descomunalmente potente con puertos frontales USB-C y Thunderbolt 5 en M4 Pro.",
        specs: [
          "Nuevo diseño cuadrado de apenas 12.7 cm por lado con huella de carbono neutra",
          "16 GB de memoria unificada base (expandible hasta 64 GB en M4 Pro)",
          "2 puertos USB-C frontales + 3 puertos Thunderbolt 4/5 traseros + HDMI + Ethernet",
          "Ideal para desarrolladores, estudios creativos y servidores de IA local"
        ],
        variants: [
          "Mac mini M4 (16GB/256GB) - $2.999.000",
          "Mac mini M4 (16GB/512GB) - $3.899.000",
          "Mac mini M4 Pro (24GB/512GB) - $6.699.000"
        ],
        colors: [
          {
            "name": "Plata Clásica",
            "hex": "#DCDFE3"
          }
        ]
      },
      {
        id: 'mac-studio-m4',
        category: 'mac',
        badge: "Supercomputadora IA",
        title: "Mac Studio (M4 Max / M4 Ultra)",
        price: 9999000,
        img: IMG_MACBOOK,
        shortDesc: "La bestia de escritorio para producción cinematográfica 8K, compilación masiva y entrenamiento de modelos LLM locales.",
        specs: [
          "Chips M4 Max (16 núcleos CPU) o M4 Ultra (hasta 32 núcleos CPU y 80 GPU)",
          "Hasta 256 GB de memoria unificada de ultra alto ancho de banda",
          "6 puertos Thunderbolt 5, Ethernet de 10 Gb, lector SDXC frontal y HDMI 2.1",
          "Sistema térmico silencioso de doble turbina en aluminio extruido"
        ],
        variants: [
          "M4 Max (36GB/512GB) - $9.999.000",
          "M4 Max (64GB/1TB) - $12.999.000",
          "M4 Ultra (128GB/2TB) - $21.999.000"
        ],
        colors: [
          {
            "name": "Plata Clásica",
            "hex": "#DCDFE3"
          }
        ]
      },
      {
        id: 'macbook-pro-m3',
        category: 'mac',
        badge: "Oportunidad Pro",
        title: "MacBook Pro 14\" y 16\" (M3 Pro / Max)",
        price: 7299000,
        img: IMG_MACBOOK,
        shortDesc: "Pantalla Liquid Retina XDR, hasta 22 horas de batería y todos los puertos profesionales a precio especial de liquidación.",
        specs: [
          "Chip Apple M3 Pro o M3 Max con trazado de rayos por hardware",
          "18 GB o 36 GB de memoria unificada ultrarrápida",
          "Puertos HDMI, lector SDXC, MagSafe 3 y 3x Thunderbolt 4",
          "Acabado Negro Espacial (Space Black) o Plata"
        ],
        variants: [
          "14\" M3 Pro (18GB/512GB) - $7.299.000",
          "16\" M3 Pro (18GB/512GB) - $8.999.000"
        ],
        colors: [
          {
            "name": "Negro Espacial",
            "hex": "#2E3033"
          },
          {
            "name": "Plata",
            "hex": "#E3E4E6"
          }
        ]
      },
      {
        id: 'macbook-air-m3',
        category: 'mac',
        badge: "Favorita Estudiantes",
        title: "MacBook Air 13\" y 15\" (Chip M3 / M2)",
        price: 4299000,
        img: IMG_MACBOOK,
        shortDesc: "El ingreso ideal al mundo MacBook: ultraligera, silenciosa, con Wi-Fi 6E y hasta 18 horas de batería.",
        specs: [
          "Chip Apple M3 o M2 de 8 núcleos con diseño delgado de aluminio reciclado",
          "Pantalla Liquid Retina de 13.6\" o 15.3\" con True Tone",
          "Cámara FaceTime HD 1080p y Touch ID integrado",
          "Colores: Medianoche, Blanco Estelar, Gris Espacial y Plata"
        ],
        variants: [
          "13\" M2 (8GB/256GB) - $4.299.000",
          "13\" M3 (16GB/256GB) - $4.699.000",
          "15\" M3 (16GB/512GB) - $5.899.000"
        ],
        colors: [
          {
            "name": "Medianoche",
            "hex": "#1C2331"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F3EFE0"
          },
          {
            "name": "Gris Espacial",
            "hex": "#535150"
          },
          {
            "name": "Plata",
            "hex": "#E3E4E6"
          }
        ]
      },
      {
        id: 'ipad-pro-m5',
        category: 'ipad',
        badge: "Nuevo 2026 • Tandem OLED",
        title: "iPad Pro 11\" y 13\" (Chip M5)",
        price: 6499000,
        img: IMG_IPAD,
        shortDesc: "La cúspide de las tablets en 2026: Chip M5 de 2nm, pantalla Ultra Retina XDR Tandem OLED 2.0 y Wi-Fi 7 en solo 5.0 mm.",
        specs: [
          "Pantalla Ultra Retina XDR OLED en tándem con ProMotion 120Hz y opción Nano-Texturizada",
          "Chip Apple M5 con 16 GB de RAM base y motor neuronal para Apple Intelligence 3.0",
          "Conectividad Thunderbolt 5 / USB 4 y soporte para Apple Pencil Pro",
          "Escáner LiDAR de nueva generación y 4 micrófonos con calidad de estudio"
        ],
        variants: [
          "11\" M5 Wi-Fi 256GB - $6.499.000",
          "11\" M5 Wi-Fi 512GB - $7.499.000",
          "13\" M5 Wi-Fi 256GB - $7.999.000"
        ],
        colors: [
          {
            "name": "Negro Espacial",
            "hex": "#2E3033"
          },
          {
            "name": "Plata",
            "hex": "#E3E4E6"
          }
        ]
      },
      {
        id: 'ipad-pro-m4',
        category: 'ipad',
        badge: "Ultra Fino 5.1mm",
        title: "iPad Pro 11\" y 13\" (Chip M4)",
        price: 5499000,
        img: IMG_IPAD,
        shortDesc: "Pantalla Ultra Retina XDR OLED en tándem y el potente Chip M4 para diseño 3D, arquitectura y edición de video ProRes.",
        specs: [
          "Pantalla Ultra Retina XDR con brillo pico de 1600 nits HDR",
          "Chip M4 con motor neuronal de 38 billones de operaciones por segundo",
          "Compatible con Apple Pencil Pro y Magic Keyboard de aluminio con trackpad háptico",
          "Colores: Negro Espacial y Plata"
        ],
        variants: [
          "11\" M4 Wi-Fi 256GB - $5.499.000",
          "11\" M4 Wi-Fi 512GB - $6.399.000",
          "13\" M4 Wi-Fi 256GB - $6.999.000"
        ],
        colors: [
          {
            "name": "Negro Espacial",
            "hex": "#2E3033"
          },
          {
            "name": "Plata",
            "hex": "#E3E4E6"
          }
        ]
      },
      {
        id: 'ipad-air-m4',
        category: 'ipad',
        badge: "Nuevo 2026 • 11\" y 13\"",
        title: "iPad Air 11\" y 13\" (Chip M4)",
        price: 3599000,
        img: IMG_IPAD,
        shortDesc: "El iPad Air más veloz de la historia ahora con Chip M4, pantalla de alto brillo de 600 nits y soporte completo para Apple Pencil Pro.",
        specs: [
          "Chip Apple M4 de 8 núcleos CPU y 10 núcleos GPU con Ray Tracing",
          "Disponible en 11 pulgadas portátil y 13 pulgadas de gran formato",
          "Cámara frontal ultra gran angular de 12 MP en orientación horizontal",
          "Compatible con el nuevo Magic Keyboard y Apple Pencil Pro"
        ],
        variants: [
          "11\" M4 128GB Wi-Fi - $3.599.000",
          "11\" M4 256GB Wi-Fi - $4.199.000",
          "13\" M4 128GB Wi-Fi - $4.699.000"
        ],
        colors: [
          {
            "name": "Azul Cielo",
            "hex": "#9BB8D3"
          },
          {
            "name": "Morado Pastel",
            "hex": "#C6BEE2"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F3EFE0"
          },
          {
            "name": "Gris Espacial",
            "hex": "#535150"
          }
        ]
      },
      {
        id: 'ipad-air-m2',
        category: 'ipad',
        badge: "Potencia M2",
        title: "iPad Air 11\" y 13\" (Chip M2)",
        price: 2999000,
        img: IMG_IPAD,
        shortDesc: "Rendimiento M2 extraordinario en dos tamaños con pantalla Liquid Retina laminada y diseño en aluminio reciclado.",
        specs: [
          "Chip Apple M2 con 8 GB de memoria unificada para Apple Intelligence",
          "Pantalla Liquid Retina con gama cromática P3 y revestimiento antirreflejo",
          "Touch ID integrado en el botón superior y Wi-Fi 6E",
          "Colores: Azul, Morado, Blanco Estelar y Gris Espacial"
        ],
        variants: [
          "11\" M2 128GB Wi-Fi - $2.999.000",
          "11\" M2 256GB Wi-Fi - $3.499.000",
          "13\" M2 128GB Wi-Fi - $3.999.000"
        ],
        colors: [
          {
            "name": "Azul",
            "hex": "#9BB8D3"
          },
          {
            "name": "Morado",
            "hex": "#C6BEE2"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F3EFE0"
          },
          {
            "name": "Gris Espacial",
            "hex": "#535150"
          }
        ]
      },
      {
        id: 'ipad-mini-a17-pro',
        category: 'ipad',
        badge: "IA Ultraportátil 8.3\"",
        title: "iPad mini (7.ª Gen - Chip A17 Pro)",
        price: 2699000,
        img: IMG_IPAD,
        shortDesc: "Toda la potencia del Chip A17 Pro y Apple Intelligence en un diseño compacto de 8.3 pulgadas compatible con Apple Pencil Pro.",
        specs: [
          "Chip A17 Pro con GPU de 5 núcleos y trazado de rayos por hardware",
          "Pantalla Liquid Retina de 8.3 pulgadas con True Tone y gama P3",
          "Compatible con Apple Pencil Pro (gesto de apretar y rotación)",
          "Puerto USB-C el doble de rápido (10 Gbps) y 128 GB de almacenamiento base"
        ],
        variants: [
          "128 GB Wi-Fi - $2.699.000",
          "256 GB Wi-Fi - $3.199.000",
          "128 GB Wi-Fi + Cellular - $3.499.000"
        ],
        colors: [
          {
            "name": "Azul Suave",
            "hex": "#A3B9D1"
          },
          {
            "name": "Morado",
            "hex": "#C9C2DF"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F3EFE0"
          },
          {
            "name": "Gris Espacial",
            "hex": "#535150"
          }
        ]
      },
      {
        id: 'ipad-11-gen',
        category: 'ipad',
        badge: "Nuevo 2026 • Apple Intelligence",
        title: "iPad (11.ª Generación - Chip A16 / A17)",
        price: 2199000,
        img: IMG_IPAD,
        shortDesc: "El iPad más popular se renueva en 2026 con el doble de almacenamiento base (128 GB), chip preparado para IA y pantalla de 10.9\".",
        specs: [
          "Pantalla Liquid Retina de 10.9 pulgadas de borde a borde",
          "Chip de nueva generación con 8 GB de RAM para multitarea fluida",
          "Cámara frontal horizontal de 12 MP con Encuadre Centrado",
          "Compatible con Magic Keyboard Folio y Apple Pencil (USB-C)"
        ],
        variants: [
          "128 GB Wi-Fi - $2.199.000",
          "256 GB Wi-Fi - $2.699.000"
        ],
        colors: [
          {
            "name": "Azul Vivo",
            "hex": "#5487B2"
          },
          {
            "name": "Rosa Pastel",
            "hex": "#E4A2B6"
          },
          {
            "name": "Amarillo Solar",
            "hex": "#F3D458"
          },
          {
            "name": "Plata Clásica",
            "hex": "#DCDFE3"
          }
        ]
      },
      {
        id: 'ipad-10-gen',
        category: 'ipad',
        badge: "Precio Especial",
        title: "iPad (10.ª Generación)",
        price: 1799000,
        img: IMG_IPAD,
        shortDesc: "Diseño moderno todo pantalla colorido ideal para colegio, universidad, lectura, streaming y notas digitales.",
        specs: [
          "Pantalla Liquid Retina de 10.9\" con True Tone",
          "Chip A14 Bionic, conector USB-C y Touch ID en botón superior",
          "Cámaras de 12 MP y altavoces estéreo en horizontal",
          "Colores vibrantes: Azul, Rosa, Amarillo y Plata"
        ],
        variants: [
          "64 GB Wi-Fi - $1.799.000",
          "256 GB Wi-Fi - $2.399.000"
        ],
        colors: [
          {
            "name": "Azul Vivo",
            "hex": "#5487B2"
          },
          {
            "name": "Rosa",
            "hex": "#DE6483"
          },
          {
            "name": "Amarillo",
            "hex": "#F2D357"
          },
          {
            "name": "Plata",
            "hex": "#DCDFE3"
          }
        ]
      },
      {
        id: 'watch-ultra-3',
        category: 'watch',
        badge: "Nuevo 2026 • Satelital",
        title: "Apple Watch Ultra 3 (49mm Titanio)",
        price: 4499000,
        img: IMG_WATCH,
        shortDesc: "El reloj deportivo y de expedición definitivo 2026: conexión satelital fuera de red, alertas de hipertensión y pantalla OLED de 3500 nits.",
        specs: [
          "Caja de titanio aeroespacial de 49 mm (Titanio Natural o Titanio Negro Satinado)",
          "Chip S11 SiP con mensajes vía satélite sin necesidad de llevar el iPhone",
          "Detección de tendencias de presión arterial (hipertensión) y apnea del sueño",
          "Batería extrema de hasta 48 horas de uso normal y 96 horas en modo ahorro"
        ],
        variants: [
          "Titanio Natural 49mm - $4.499.000",
          "Titanio Negro 49mm - $4.599.000",
          "Con Correa Milanese de Titanio - $4.999.000"
        ],
        colors: [
          {
            "name": "Titanio Natural",
            "hex": "#9E978E"
          },
          {
            "name": "Titanio Negro Satinado",
            "hex": "#222224"
          }
        ]
      },
      {
        id: 'watch-series-12',
        category: 'watch',
        badge: "Nuevo 2026 • Salud IA",
        title: "Apple Watch Series 12 (42mm / 46mm)",
        price: 2499000,
        img: IMG_WATCH,
        shortDesc: "Nuevo lanzamiento 2026: pantalla Micro-LED/LTPO3 ultrabrillante, sensor de presión arterial y entrenador de salud con Apple Intelligence.",
        specs: [
          "Diseño ultradelgado de 9.5 mm con cristal frontal de zafiro o Ion-X reforzado",
          "Chip S12 SiP con procesamiento neuronal en la muñeca y gesto de doble toque 2.0",
          "Monitoreo continuo de presión arterial, apnea del sueño, ECG y oxígeno en sangre",
          "Carga ultrarrápida: de 0 a 80% en apenas 20 minutos"
        ],
        variants: [
          "Aluminio 42mm GPS - $2.499.000",
          "Aluminio 46mm GPS - $2.699.000",
          "Titanio Pulido 46mm GPS+Cell - $3.899.000"
        ],
        colors: [
          {
            "name": "Negro Azabache (Jet Black)",
            "hex": "#111213"
          },
          {
            "name": "Oro Rosa",
            "hex": "#E4C3B7"
          },
          {
            "name": "Plata",
            "hex": "#E4E5E7"
          },
          {
            "name": "Titanio Gris Pizarra",
            "hex": "#44464B"
          }
        ]
      },
      {
        id: 'watch-series-11',
        category: 'watch',
        badge: "5G RedCap & Salud",
        title: "Apple Watch Series 11 (42mm / 46mm)",
        price: 2199000,
        img: IMG_WATCH,
        shortDesc: "Gran pantalla de ángulo amplio, conectividad celular 5G RedCap de bajo consumo y métricas avanzadas de entrenamiento.",
        specs: [
          "Pantalla OLED de gran ángulo un 40% más brillante al mirarla de lado",
          "Chip S11 SiP con detección de caídas, choques y signos vitales nocturnos",
          "Sensores de profundidad y temperatura del agua para snorkel y natación",
          "Acabados: Negro Azabache brillante, Oro Rosa, Plata y Titanio"
        ],
        variants: [
          "Aluminio 42mm GPS - $2.199.000",
          "Aluminio 46mm GPS - $2.399.000",
          "Titanio 46mm GPS+Cell - $3.599.000"
        ],
        colors: [
          {
            "name": "Negro Azabache",
            "hex": "#111213"
          },
          {
            "name": "Oro Rosa",
            "hex": "#E4C3B7"
          },
          {
            "name": "Plata",
            "hex": "#E4E5E7"
          }
        ]
      },
      {
        id: 'watch-ultra-2',
        category: 'watch',
        badge: "Titanio Negro & Natural",
        title: "Apple Watch Ultra 2 (49mm GPS + Cellular)",
        price: 3899000,
        img: IMG_WATCH,
        shortDesc: "Resistencia militar MIL-STD 810H, sirena de 86 decibeles, GPS de doble frecuencia L1+L5 y buceo recreativo hasta 40 metros.",
        specs: [
          "Caja de titanio de 49 mm resistente a la corrosión con cristal de zafiro plano",
          "Botón de Acción personalizable en Naranja Internacional",
          "Hasta 36 horas de autonomía normal y 72 horas en modo bajo consumo",
          "Correas: Alpine Loop, Trail Loop, Ocean Band y Milanese de Titanio"
        ],
        variants: [
          "Titanio Natural 49mm - $3.899.000",
          "Titanio Negro Satinado 49mm - $3.999.000"
        ],
        colors: [
          {
            "name": "Titanio Natural",
            "hex": "#9E978E"
          },
          {
            "name": "Titanio Negro",
            "hex": "#222224"
          }
        ]
      },
      {
        id: 'watch-series-10',
        category: 'watch',
        badge: "Diseño Delgado",
        title: "Apple Watch Series 10 (42mm / 46mm)",
        price: 1899000,
        img: IMG_WATCH,
        shortDesc: "El rediseño clásico con pantalla amplia, reproducción de música por el altavoz integrado y carga rápida en 30 minutos.",
        specs: [
          "Chip S10 SiP de 4 núcleos neuronales",
          "Sensores de temperatura del agua, profundidad, ECG y ciclo menstrual",
          "Notificaciones de apnea del sueño y frecuencia cardíaca alta/baja",
          "Acabados: Negro Azabache brillante, Oro Rosa y Plata"
        ],
        variants: [
          "Aluminio 42mm GPS - $1.899.000",
          "Aluminio 46mm GPS - $2.099.000"
        ],
        colors: [
          {
            "name": "Negro Azabache",
            "hex": "#111213"
          },
          {
            "name": "Oro Rosa",
            "hex": "#E4C3B7"
          },
          {
            "name": "Plata",
            "hex": "#E4E5E7"
          }
        ]
      },
      {
        id: 'watch-se-3',
        category: 'watch',
        badge: "Nuevo 2026 • Calidad/Precio",
        title: "Apple Watch SE (3.ª Generación - 2026)",
        price: 1399000,
        img: IMG_WATCH,
        shortDesc: "El reloj inteligente esencial renovado con pantalla más grande de bordes delgados, chip S10 rápido y Detección de Choques.",
        specs: [
          "Pantallas actualizadas de 41 mm y 45 mm con mayor área activa",
          "Chip S10 SiP ultrarrápido compatible con gestos y Siri en el dispositivo",
          "Resistencia al agua 50m, control del sueño y Configuración Familiar para niños",
          "Colores: Medianoche, Blanco Estelar, Azul y Plata"
        ],
        variants: [
          "41mm GPS - $1.399.000",
          "45mm GPS - $1.549.000"
        ],
        colors: [
          {
            "name": "Medianoche",
            "hex": "#1C2331"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F3EFE0"
          },
          {
            "name": "Plata",
            "hex": "#E4E5E7"
          }
        ]
      },
      {
        id: 'watch-se-2',
        category: 'watch',
        badge: "Acceso Apple Watch",
        title: "Apple Watch SE (2.ª Generación)",
        price: 1099000,
        img: IMG_WATCH,
        shortDesc: "La forma más económica de estrenar Apple Watch original con todas las funciones de actividad, salud cardíaca y seguridad.",
        specs: [
          "Chip S8 SiP de doble núcleo",
          "Resistencia al agua hasta 50 metros para natación",
          "Monitoreo de frecuencia cardíaca, fases del sueño y llamadas de emergencia",
          "Cajas de 40 mm y 44 mm en Medianoche, Estelar y Plata"
        ],
        variants: [
          "40mm GPS - $1.099.000",
          "44mm GPS - $1.249.000"
        ],
        colors: [
          {
            "name": "Medianoche",
            "hex": "#1C2331"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#F3EFE0"
          },
          {
            "name": "Plata",
            "hex": "#E4E5E7"
          }
        ]
      },
      {
        id: 'airpods-pro-3',
        category: 'airpods',
        badge: "Nuevo 2026 • Chip H3 + Salud",
        title: "AirPods Pro 3 (Estuche MagSafe USB-C con Pantalla Táctil)",
        price: 1399000,
        img: IMG_AIRPODS,
        shortDesc: "La nueva generación 2026 con Chip H3, Cancelación Activa de Ruido 4x superior, sensor de frecuencia cardíaca y temperatura en oído, y traducción en vivo con Apple Intelligence.",
        specs: [
          "Nuevo Chip H3 de ultra baja latencia y Audio Lossless inalámbrico",
          "Sensores biométricos de ritmo cardíaco y temperatura corporal integrados",
          "Cancelación Activa de Ruido (ANC) 4x y Modo Audífono Clínico 2.0",
          "Estuche MagSafe USB-C con altavoz, chip U2 de rastreo milimétrico y 36h de batería"
        ],
        variants: [
          "AirPods Pro 3 (USB-C MagSafe 2026) - $1.399.000"
        ],
        colors: [
          {
            "name": "Blanco Brillante Original",
            "hex": "#FFFFFF"
          },
          {
            "name": "Negro Titanio Hi-Fi",
            "hex": "#27282A"
          }
        ]
      },
      {
        id: 'airpods-max-2',
        category: 'airpods',
        badge: "Nuevo 2026 • Studio Hi-Fi",
        title: "AirPods Max 2 (Chip H3 + Audio Lossless USB-C)",
        price: 2899000,
        img: IMG_AIRPODS,
        shortDesc: "Diadema de alta fidelidad rediseñada en 2026: 30% más ligeros, Chip H3 dual en cada casco, Audio Adaptativo, Audio sin pérdida por USB-C y nuevos acabados en Titanio.",
        specs: [
          "Doble Chip H3 (uno en cada auricular) con ecualización computacional de 10 bandas",
          "Audio Lossless de 24 bits / 48 kHz sin latencia y Audio Espacial con seguimiento dinámico",
          "Cancelación Activa de Ruido profesional de nueva generación",
          "Colores 2026: Negro Titanio, Plata Estelar, Carmesí, Azul Medianoche y Morado"
        ],
        variants: [
          "Negro Titanio - $2.899.000",
          "Plata Estelar - $2.899.000",
          "Azul Medianoche - $2.899.000",
          "Carmesí Especial - $2.999.000"
        ],
        colors: [
          {
            "name": "Negro Titanio",
            "hex": "#28292B"
          },
          {
            "name": "Plata Estelar",
            "hex": "#E4E5E7"
          },
          {
            "name": "Azul Medianoche",
            "hex": "#2B3547"
          },
          {
            "name": "Carmesí RedCover",
            "hex": "#A81C28"
          },
          {
            "name": "Morado Profundo",
            "hex": "#584C66"
          }
        ]
      },
      {
        id: 'airpods-4-anc',
        category: 'airpods',
        badge: "Best Seller • Diseño Abierto ANC",
        title: "AirPods 4 con Cancelación Activa de Ruido (ANC)",
        price: 899000,
        img: IMG_AIRPODS,
        shortDesc: "Por primera vez, Cancelación Activa de Ruido, Audio Adaptativo y Modo Ambiente en un diseño abierto sin almohadillas de silicona.",
        specs: [
          "Chip H2 con Cancelación Activa de Ruido y Aislamiento de Voz en llamadas",
          "Estuche de carga inalámbrica compatible con MagSafe, Apple Watch y USB-C con altavoz",
          "Audio Espacial personalizado con seguimiento dinámico de la cabeza",
          "Resistencia al polvo, al sudor y al agua (IP54) con hasta 30 horas de batería"
        ],
        variants: [
          "AirPods 4 con ANC (Estuche Inalámbrico USB-C) - $899.000"
        ],
        colors: [
          {
            "name": "Blanco Brillante Original",
            "hex": "#FFFFFF"
          }
        ]
      },
      {
        id: 'airpods-4',
        category: 'airpods',
        badge: "Gama Actual • Chip H2",
        title: "AirPods 4 (Con Estuche de Carga USB-C)",
        price: 679000,
        img: IMG_AIRPODS,
        shortDesc: "Contorno ergonómico totalmente rediseñado para ofrecer comodidad todo el día, acústica superior con Chip H2 y llamadas nítidas.",
        specs: [
          "Chip H2 diseñado por Apple con graves profundos y agudos cristalinos",
          "Audio Espacial personalizado y gestos con la cabeza para responder a Siri",
          "Estuche de carga compacto USB-C con hasta 30 horas de autonomía total",
          "Certificación IP54 contra agua, sudor y polvo"
        ],
        variants: [
          "AirPods 4 Estándar (USB-C) - $679.000"
        ],
        colors: [
          {
            "name": "Blanco Brillante Original",
            "hex": "#FFFFFF"
          }
        ]
      },
      {
        id: 'airpods-pro-2',
        category: 'airpods',
        badge: "Audio Pro • USB-C",
        title: "AirPods Pro (2.ª Generación) con MagSafe USB-C",
        price: 1129000,
        img: IMG_AIRPODS,
        shortDesc: "Cancelación Activa de Ruido de referencia, Audio Adaptativo, Detección de Conversación y funciones certificadas de Salud Auditiva.",
        specs: [
          "Chip H2 con arquitectura acústica a medida y control táctil de volumen en el vástago",
          "Cuatro tamaños de almohadillas de silicona (XS, S, M, L) para sellado acústico",
          "Estuche de carga MagSafe (USB-C) con Rastreo Preciso y enganche para correa",
          "Protección IP54 y hasta 6 horas de escucha con una sola carga"
        ],
        variants: [
          "AirPods Pro 2 (Estuche MagSafe USB-C) - $1.129.000"
        ],
        colors: [
          {
            "name": "Blanco Brillante Original",
            "hex": "#FFFFFF"
          }
        ]
      },
      {
        id: 'airpods-max-usbc',
        category: 'airpods',
        badge: "Alta Fidelidad • USB-C",
        title: "AirPods Max (Edición USB-C)",
        price: 2499000,
        img: IMG_AIRPODS,
        shortDesc: "La experiencia definitiva de auriculares de diadema con transductores dinámicos diseñados por Apple, malla transpirable y aluminio anodizado.",
        specs: [
          "Transductor dinámico de 40 mm con doble imán de neodimio sin distorsión",
          "9 micrófonos para Cancelación Activa de Ruido líder y Modo Ambiente",
          "Digital Crown para control preciso de volumen, pistas y llamadas",
          "Colores: Medianoche, Blanco Estelar, Azul, Morado y Naranja"
        ],
        variants: [
          "Medianoche USB-C - $2.499.000",
          "Blanco Estelar USB-C - $2.499.000",
          "Azul USB-C - $2.499.000"
        ],
        colors: [
          {
            "name": "Medianoche",
            "hex": "#1F242E"
          },
          {
            "name": "Blanco Estelar",
            "hex": "#EDE8DD"
          },
          {
            "name": "Azul Cielo",
            "hex": "#7799B5"
          },
          {
            "name": "Morado",
            "hex": "#887E98"
          },
          {
            "name": "Naranja",
            "hex": "#DC6C4C"
          }
        ]
      },
      {
        id: 'airpods-3',
        category: 'airpods',
        badge: "Clásico MagSafe",
        title: "AirPods (3.ª Generación) con Estuche MagSafe",
        price: 589000,
        img: IMG_AIRPODS,
        shortDesc: "Audio Espacial con seguimiento dinámico de la cabeza, ecualización adaptativa y sensor de presión en un formato ligero.",
        specs: [
          "Ecualización Adaptativa que ajusta la música en tiempo real a tu oído",
          "Audio Espacial tridimensional para música, películas y llamadas FaceTime",
          "Resistencia al agua y al sudor (IPX4) en auriculares y estuche",
          "Hasta 6 horas de reproducción continua y 30 horas con el estuche MagSafe"
        ],
        variants: [
          "AirPods 3.ª Gen (Estuche MagSafe) - $589.000"
        ],
        colors: [
          {
            "name": "Blanco Brillante Original",
            "hex": "#FFFFFF"
          }
        ]
      },
      {
        id: 'samsung-s26-ultra',
        category: 'samsung',
        badge: "Gama 2026 • Buque Insignia Galaxy",
        title: "Samsung Galaxy S26 Ultra 5G (256GB - 1TB • S-Pen)",
        price: 6499000,
        img: IMG_IPHONE_PRO,
        shortDesc: "El nuevo rey Android de 2026: Chasis de Titanio Grado 5 con esquinas ergonómicas, procesador Snapdragon 8 Elite Gen 2 for Galaxy, cámara cuádruple de 200 MP + Periscopio 50 MP y Galaxy AI 3.0.",
        specs: [
          "Pantalla Dynamic AMOLED 2X de 6.9\" QHD+ 120Hz con Gorilla Glass Armor 2 antirreflejo",
          "Procesador Snapdragon 8 Elite Gen 2 for Galaxy (2nm) con 16 GB de RAM",
          "Sistema Cuádruple: Principal 200 MP + Ultra Gran Angular 50 MP + Tele 50 MP (5x) + Tele 50 MP (3x)",
          "S-Pen integrado con Bluetooth, batería de 5.500 mAh con carga de 65W y 7 años de actualizaciones"
        ],
        variants: [
          "256 GB / 16GB RAM - Titanio Negro - $6.499.000",
          "512 GB / 16GB RAM - Titanio Plata - $7.199.000",
          "1 TB / 16GB RAM - Titanio Azul - $8.199.000"
        ],
        colors: [
          {
            "name": "Titanio Negro",
            "hex": "#242528"
          },
          {
            "name": "Titanio Plata Sombra",
            "hex": "#CED2D8"
          },
          {
            "name": "Titanio Azul Índigo",
            "hex": "#374B63"
          },
          {
            "name": "Titanio Verde Jade",
            "hex": "#4B6358"
          }
        ]
      },
      {
        id: 'samsung-s26-plus',
        category: 'samsung',
        badge: "Gama 2026 • Gran Pantalla QHD+",
        title: "Samsung Galaxy S26+ 5G (256GB - 512GB)",
        price: 5199000,
        img: IMG_IPHONE_16,
        shortDesc: "Pantalla inmersiva QHD+ de 6.7 pulgadas con biseles ultradelgados, batería de 5.000 mAh de silicio-carbono y toda la suite Galaxy AI 3.0.",
        specs: [
          "Pantalla Dynamic AMOLED 2X de 6.7\" QHD+ de hasta 2.800 nits y 1-120Hz",
          "Procesador de 2 nanómetros con cámara de vapor un 40% mayor y 12 GB de RAM",
          "Triple cámara ProVisual Engine de 50 MP con Nightography 2026 y grabación 8K",
          "Carga superrápida de 45W, carga inalámbrica Qi2 y certificación IP68"
        ],
        variants: [
          "256 GB - Azul Hielo / Negro / Plata - $5.199.000",
          "512 GB - $5.799.000"
        ],
        colors: [
          {
            "name": "Azul Hielo",
            "hex": "#BDD2E2"
          },
          {
            "name": "Negro Ónix",
            "hex": "#222325"
          },
          {
            "name": "Plata",
            "hex": "#E0E2E5"
          },
          {
            "name": "Verde Salvia",
            "hex": "#9CB2A4"
          }
        ]
      },
      {
        id: 'samsung-s26',
        category: 'samsung',
        badge: "Gama 2026 • Compacto Flagship",
        title: "Samsung Galaxy S26 5G (256GB - 512GB)",
        price: 4299000,
        img: IMG_IPHONE_16,
        shortDesc: "Potencia de buque insignia en un formato compacto y ligero de 6.2\", con 12 GB de RAM base, Armor Aluminum y funciones completas de Galaxy AI.",
        specs: [
          "Pantalla Dynamic AMOLED 2X de 6.2\" FHD+ LTPO 1-120Hz",
          "Procesador de nueva generación de 2nm con 12 GB de memoria RAM",
          "Triple cámara trasera de 50 MP + Teleobjetivo óptico 3x + Ultra Gran Angular 12 MP",
          "Batería de 4.300 mAh de alta densidad y resistencia al agua IP68"
        ],
        variants: [
          "256 GB - Negro Ónix / Menta / Plata - $4.299.000",
          "512 GB - $4.799.000"
        ],
        colors: [
          {
            "name": "Negro Ónix",
            "hex": "#222325"
          },
          {
            "name": "Menta Fresca",
            "hex": "#B8DFD1"
          },
          {
            "name": "Azul Hielo",
            "hex": "#BDD2E2"
          },
          {
            "name": "Plata",
            "hex": "#E0E2E5"
          }
        ]
      },
      {
        id: 'samsung-s26-slim',
        category: 'samsung',
        badge: "Gama 2026 • Ultra Delgado 5.6mm",
        title: "Samsung Galaxy S26 Slim / Edge 5G (256GB - 512GB)",
        price: 5599000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Ingeniería extrema en solo 5.6 mm de grosor con cámara principal de 200 MP, marco de titanio cepillado y pantalla de 6.7 pulgadas.",
        specs: [
          "Chasis ultradelgado de 5.6 mm y solo 162 gramos con estructura de Titanio",
          "Pantalla Dynamic AMOLED 2X de 6.7\" 120Hz con Gorilla Glass Ceramic",
          "Cámara principal ISOCELL de 200 MP con zoom de calidad óptica 2x y 4x",
          "Procesador Snapdragon 8 Elite Gen 2 y Galaxy AI integrada"
        ],
        variants: [
          "256 GB - Titanio Plata / Titanio Carbón - $5.599.000",
          "512 GB - $6.199.000"
        ],
        colors: [
          {
            "name": "Titanio Plata Ultra",
            "hex": "#D2D5DA"
          },
          {
            "name": "Titanio Carbón",
            "hex": "#202123"
          },
          {
            "name": "Titanio Oro Champagne",
            "hex": "#E8DCC8"
          }
        ]
      },
      {
        id: 'samsung-z-fold-7',
        category: 'samsung',
        badge: "Plegable Insignia 2026",
        title: "Samsung Galaxy Z Fold 7 5G (256GB - 1TB)",
        price: 8299000,
        img: IMG_IPHONE_PRO,
        shortDesc: "El plegable más delgado y potente de Samsung: pantalla interna de 8.0\" sin pliegue perceptible, cámara Ultra de 200 MP y multitarea de escritorio DeX.",
        specs: [
          "Pantalla principal desplegable de 8.0\" Dynamic AMOLED 2X + Externa de 6.5\" formato 21:9",
          "Grosor plegado de apenas 8.9 mm con bisagra FlexHinge de titanio",
          "Cámara principal de 200 MP heredada de la línea Ultra + 12 GB / 16 GB de RAM",
          "Compatibilidad con S-Pen Fold Edition, resistencia IP48 y Galaxy AI para pantallas grandes"
        ],
        variants: [
          "256 GB - Plata Sombra / Negro - $8.299.000",
          "512 GB - $8.999.000",
          "1 TB - $9.999.000"
        ],
        colors: [
          {
            "name": "Plata Sombra",
            "hex": "#9D9FA2"
          },
          {
            "name": "Negro Jet",
            "hex": "#1E1E20"
          },
          {
            "name": "Azul Marino Oscuro",
            "hex": "#253549"
          }
        ]
      },
      {
        id: 'samsung-z-flip-7',
        category: 'samsung',
        badge: "Plegable Compacto 2026",
        title: "Samsung Galaxy Z Flip 7 5G (256GB - 512GB)",
        price: 4999000,
        img: IMG_IPHONE_16,
        shortDesc: "Estilo icónico de bolsillo con nueva pantalla externa FlexWindow de borde a borde de 4.0\", cámara FlexCam de 50 MP con IA y batería de 4.300 mAh.",
        specs: [
          "Pantalla externa Super AMOLED de 4.0\" 120Hz + Interna plegable de 6.8\" FHD+ 120Hz",
          "Cámara principal de 50 MP con Auto Zoom inteligente para manos libres en FlexCam",
          "Batería ampliada de 4.300 mAh y procesador de 3nm de alto rendimiento",
          "Colores: Azul Hielo, Verde Menta, Plata Sombra y Grafito"
        ],
        variants: [
          "256 GB - $4.999.000",
          "512 GB - $5.499.000"
        ],
        colors: [
          {
            "name": "Azul Hielo",
            "hex": "#A9C5D9"
          },
          {
            "name": "Verde Menta",
            "hex": "#B8E0CE"
          },
          {
            "name": "Plata Sombra",
            "hex": "#9D9FA2"
          },
          {
            "name": "Lavanda Suave",
            "hex": "#D2CCE3"
          }
        ]
      },
      {
        id: 'samsung-s25-ultra',
        category: 'samsung',
        badge: "Gama S25 (2025) • Titanio",
        title: "Samsung Galaxy S25 Ultra 5G (256GB - 1TB • S-Pen)",
        price: 5599000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Diseño de titanio con bordes redondeados, procesador Snapdragon 8 Elite for Galaxy, nueva cámara Ultra Gran Angular de 50 MP + Principal de 200 MP y S-Pen.",
        specs: [
          "Pantalla Dynamic AMOLED 2X de 6.9\" QHD+ con Corning Gorilla Armor 2 antirreflejo",
          "Procesador Snapdragon 8 Elite for Galaxy (3nm) con NPU un 40% más rápida",
          "Cámara 200 MP + Nuevo Ultra Gran Angular 50 MP Macro + Teleobjetivos 50 MP (5x) y 10 MP (3x)",
          "Grabación de video Log profesional de 10 bits, Audio Eraser con IA y S-Pen integrado"
        ],
        variants: [
          "256 GB - Azul Titanio / Negro Titanio / Gris Titanio - $5.599.000",
          "512 GB - $6.199.000",
          "1 TB - $7.199.000"
        ],
        colors: [
          {
            "name": "Azul Plata Titanio",
            "hex": "#8EA2B4"
          },
          {
            "name": "Negro Titanio",
            "hex": "#29292B"
          },
          {
            "name": "Gris Titanio",
            "hex": "#9C9891"
          },
          {
            "name": "Blanco Plata Titanio",
            "hex": "#E6E7E9"
          }
        ]
      },
      {
        id: 'samsung-s25-edge',
        category: 'samsung',
        badge: "Gama S25 (2025) • 5.8mm Titanio",
        title: "Samsung Galaxy S25 Edge 5G (256GB - 512GB)",
        price: 4899000,
        img: IMG_IPHONE_PRO,
        shortDesc: "El Galaxy S25 ultradelgado de 5.8 mm y 163 gramos con chasis de titanio, pantalla QHD+ de 6.7\" y sensor principal de 200 MP.",
        specs: [
          "Perfil ultradelgado de 5.8 mm con marco de Titanio y Gorilla Glass Ceramic 2",
          "Pantalla Dynamic AMOLED 2X de 6.7\" QHD+ 120Hz",
          "Cámara principal de 200 MP con Nightography y Snapdragon 8 Elite for Galaxy",
          "12 GB de RAM y todas las funciones de agentes multimodales Galaxy AI"
        ],
        variants: [
          "256 GB - Plata Titanio / Negro Jet / Azul Hielo - $4.899.000",
          "512 GB - $5.399.000"
        ],
        colors: [
          {
            "name": "Plata Titanio",
            "hex": "#CED1D6"
          },
          {
            "name": "Negro Jet Titanio",
            "hex": "#1E1F21"
          },
          {
            "name": "Azul Hielo Titanio",
            "hex": "#B8CAD8"
          }
        ]
      },
      {
        id: 'samsung-s25-plus',
        category: 'samsung',
        badge: "Gama S25 (2025)",
        title: "Samsung Galaxy S25+ 5G (256GB - 512GB)",
        price: 4499000,
        img: IMG_IPHONE_16,
        shortDesc: "Gran pantalla QHD+ de 6.7 pulgadas con ProScaler AI, procesador Snapdragon 8 Elite for Galaxy, 12 GB de RAM y batería de 4.900 mAh.",
        specs: [
          "Pantalla Dynamic AMOLED 2X de 6.7\" QHD+ (3120 x 1440) 120Hz",
          "Snapdragon 8 Elite for Galaxy en todas las versiones con 12 GB de RAM",
          "Triple cámara de 50 MP con motor ProVisual de nueva generación",
          "Carga rápida de 45W, Wi-Fi 7 y cuerpo de Armor Aluminum"
        ],
        variants: [
          "256 GB - Azul Marino / Menta / Bruma / Plata - $4.499.000",
          "512 GB - $4.999.000"
        ],
        colors: [
          {
            "name": "Azul Marino",
            "hex": "#23395B"
          },
          {
            "name": "Azul Hielo",
            "hex": "#BFD1DF"
          },
          {
            "name": "Menta",
            "hex": "#C6E3D5"
          },
          {
            "name": "Plata Sombra",
            "hex": "#8E9196"
          }
        ]
      },
      {
        id: 'samsung-s25',
        category: 'samsung',
        badge: "Gama S25 (2025)",
        title: "Samsung Galaxy S25 5G (128GB - 256GB)",
        price: 3699000,
        img: IMG_IPHONE_16,
        shortDesc: "Compacto, ultraligero (162g) y potentísimo gracias al chip Snapdragon 8 Elite for Galaxy y 12 GB de RAM de serie para Galaxy AI.",
        specs: [
          "Pantalla Dynamic AMOLED 2X de 6.2\" FHD+ 1-120Hz de 2.600 nits",
          "Chip Snapdragon 8 Elite for Galaxy + 12 GB de memoria RAM",
          "Cámara triple: 50 MP Principal + 12 MP Ultra Gran Angular + 10 MP Teleobjetivo 3x",
          "Funciones Now Brief, Circle to Search y Traducción Simultánea de llamadas"
        ],
        variants: [
          "128 GB - $3.699.000",
          "256 GB - $3.999.000"
        ],
        colors: [
          {
            "name": "Azul Marino",
            "hex": "#23395B"
          },
          {
            "name": "Azul Hielo",
            "hex": "#BFD1DF"
          },
          {
            "name": "Menta",
            "hex": "#C6E3D5"
          },
          {
            "name": "Plata Sombra",
            "hex": "#8E9196"
          }
        ]
      },
      {
        id: 'samsung-s25-fe',
        category: 'samsung',
        badge: "Gama S25 • Fan Edition",
        title: "Samsung Galaxy S25 FE 5G (128GB - 256GB)",
        price: 2999000,
        img: IMG_IPHONE_16,
        shortDesc: "La edición para fans con diseño más delgado, pantalla Dynamic AMOLED 2X de 6.7\", cámara de 50 MP con teleobjetivo óptico 3x y Galaxy AI.",
        specs: [
          "Pantalla Dynamic AMOLED 2X de 6.7\" 120Hz con Vision Booster",
          "Triple cámara de 50 MP con OIS y zoom óptico 3x",
          "Batería de 4.700 mAh para todo el día y certificación IP68",
          "Experiencia completa de Galaxy AI y One UI 7 / 8"
        ],
        variants: [
          "128 GB - $2.999.000",
          "256 GB - $3.299.000"
        ],
        colors: [
          {
            "name": "Negro Grafito",
            "hex": "#2C2E30"
          },
          {
            "name": "Azul Glaciar",
            "hex": "#9CB8CC"
          },
          {
            "name": "Verde Menta",
            "hex": "#B2DAC8"
          },
          {
            "name": "Plata",
            "hex": "#D8DADC"
          }
        ]
      },
      {
        id: 'samsung-z-fold-6',
        category: 'samsung',
        badge: "Plegable 2024/2025",
        title: "Samsung Galaxy Z Fold 6 5G (256GB - 512GB)",
        price: 6499000,
        img: IMG_IPHONE_PRO,
        shortDesc: "Productividad sin límites en una pantalla desplegable de 7.6 pulgadas de 2.600 nits con Note Assist, Intérprete en doble pantalla y Snapdragon 8 Gen 3.",
        specs: [
          "Pantalla interna de 7.6\" QXGA+ 120Hz + Pantalla externa de 6.3\" 120Hz",
          "Procesador Snapdragon 8 Gen 3 for Galaxy con 12 GB de RAM",
          "Triple cámara trasera de 50 MP + cámara bajo pantalla (UDC)",
          "Diseño simétrico de bordes rectos con certificación IP48 y Armor Aluminum"
        ],
        variants: [
          "256 GB - Plata Sombra / Azul Marino / Rosa - $6.499.000",
          "512 GB - $6.999.000"
        ],
        colors: [
          {
            "name": "Plata Sombra",
            "hex": "#9D9FA2"
          },
          {
            "name": "Azul Marino",
            "hex": "#273446"
          },
          {
            "name": "Rosa",
            "hex": "#E8C8D0"
          },
          {
            "name": "Negro Artesanal",
            "hex": "#1E1E20"
          }
        ]
      },
      {
        id: 'samsung-z-flip-6',
        category: 'samsung',
        badge: "Plegable 2024/2025",
        title: "Samsung Galaxy Z Flip 6 5G (256GB - 512GB)",
        price: 3999000,
        img: IMG_IPHONE_16,
        shortDesc: "Plegable compacto con cámara mejorada de 50 MP, cámara de vapor por primera vez en un Flip, 12 GB de RAM y batería de 4.000 mAh.",
        specs: [
          "Pantalla plegable de 6.7\" Dynamic AMOLED 2X + Externa FlexWindow de 3.4\"",
          "Snapdragon 8 Gen 3 for Galaxy con 12 GB de RAM y cámara de vapor",
          "Cámara principal de 50 MP + Ultra Gran Angular de 12 MP con Nightography",
          "Batería de 4.000 mAh y resistencia IP48"
        ],
        variants: [
          "256 GB - Azul / Amarillo / Menta / Plata - $3.999.000",
          "512 GB - $4.399.000"
        ],
        colors: [
          {
            "name": "Azul",
            "hex": "#A9C5D9"
          },
          {
            "name": "Amarillo",
            "hex": "#F4E397"
          },
          {
            "name": "Menta",
            "hex": "#B8E0CE"
          },
          {
            "name": "Plata Sombra",
            "hex": "#9D9FA2"
          }
        ]
      },
      {
        id: 'samsung-s24-ultra',
        category: 'samsung',
        badge: "Gama S24 (2024) • Best Seller Titanio",
        title: "Samsung Galaxy S24 Ultra 5G (256GB - 1TB • S-Pen)",
        price: 4599000,
        img: IMG_IPHONE_PRO,
        shortDesc: "El favorito en calidad/precio Pro: exterior de Titanio, pantalla plana de 6.8\" QHD+ antirreflejo, S-Pen integrado, cámara de 200 MP y Snapdragon 8 Gen 3.",
        specs: [
          "Pantalla plana Dynamic AMOLED 2X de 6.8\" QHD+ 120Hz con Corning Gorilla Armor",
          "Procesador Snapdragon 8 Gen 3 for Galaxy con 12 GB de RAM",
          "Cuádruple cámara: 200 MP + Teleobjetivo 50 MP (5x) + Tele 10 MP (3x) + Ultra Gran Angular 12 MP",
          "S-Pen incluido, batería de 5.000 mAh (45W) y Galaxy AI completa"
        ],
        variants: [
          "256 GB - Gris Titanio / Negro Titanio / Violeta Titanio - $4.599.000",
          "512 GB - $5.099.000",
          "1 TB - $5.799.000"
        ],
        colors: [
          {
            "name": "Gris Titanio",
            "hex": "#8F8B84"
          },
          {
            "name": "Negro Titanio",
            "hex": "#2D2C2E"
          },
          {
            "name": "Violeta Titanio",
            "hex": "#524A5E"
          },
          {
            "name": "Amarillo Titanio",
            "hex": "#EAE0B8"
          }
        ]
      },
      {
        id: 'samsung-s24-plus',
        category: 'samsung',
        badge: "Gama S24 (2024)",
        title: "Samsung Galaxy S24+ 5G (256GB - 512GB)",
        price: 3699000,
        img: IMG_IPHONE_16,
        shortDesc: "Resolución QHD+ de máxima nitidez en 6.7 pulgadas, 12 GB de memoria RAM, batería de 4.900 mAh y todas las herramientas de Galaxy AI.",
        specs: [
          "Pantalla Dynamic AMOLED 2X de 6.7\" QHD+ LTPO 1-120Hz (2.600 nits)",
          "12 GB de RAM y 256 GB / 512 GB de almacenamiento ultrarrápido",
          "Triple cámara de 50 MP con Zoom con IA y Super HDR",
          "Batería de 4.900 mAh con carga superrápida de 45W e IP68"
        ],
        variants: [
          "256 GB - Negro Ónix / Gris Mármol / Violeta Cobalto - $3.699.000",
          "512 GB - $4.099.000"
        ],
        colors: [
          {
            "name": "Negro Ónix",
            "hex": "#28282B"
          },
          {
            "name": "Gris Mármol",
            "hex": "#C5C5C7"
          },
          {
            "name": "Violeta Cobalto",
            "hex": "#59536A"
          },
          {
            "name": "Amarillo Ámbar",
            "hex": "#EFE4B8"
          }
        ]
      },
      {
        id: 'samsung-s24',
        category: 'samsung',
        badge: "Gama S24 (2024)",
        title: "Samsung Galaxy S24 5G (128GB - 256GB)",
        price: 2999000,
        img: IMG_IPHONE_16,
        shortDesc: "Diseño compacto de 6.2 pulgadas con acabado satinado en Armor Aluminum, pantalla de 2.600 nits, cámara triple con zoom óptico 3x y Galaxy AI.",
        specs: [
          "Pantalla Dynamic AMOLED 2X de 6.2\" FHD+ LTPO 1-120Hz con biseles mínimos",
          "Triple cámara: 50 MP Principal + 10 MP Teleobjetivo 3x + 12 MP Ultra Gran Angular",
          "Batería de 4.000 mAh optimizada por IA y resistencia al agua IP68",
          "Circle to Search, Live Translate y Edición Generativa de Fotos"
        ],
        variants: [
          "128 GB - $2.999.000",
          "256 GB - $3.299.000"
        ],
        colors: [
          {
            "name": "Negro Ónix",
            "hex": "#28282B"
          },
          {
            "name": "Gris Mármol",
            "hex": "#C5C5C7"
          },
          {
            "name": "Violeta Cobalto",
            "hex": "#59536A"
          },
          {
            "name": "Amarillo Ámbar",
            "hex": "#EFE4B8"
          }
        ]
      },
      {
        id: 'samsung-s24-fe',
        category: 'samsung',
        badge: "Gama S24 (2024) • Fan Edition",
        title: "Samsung Galaxy S24 FE 5G (128GB - 256GB)",
        price: 2499000,
        img: IMG_IPHONE_16,
        shortDesc: "La entrada ideal a la serie S24 y Galaxy AI con gran pantalla de 6.7 pulgadas, cámara ProVisual Engine de 50 MP y batería de 4.700 mAh.",
        specs: [
          "Pantalla Dynamic AMOLED 2X de 6.7\" FHD+ 120Hz Gorilla Glass Victus+",
          "Sistema de triple cámara de 50 MP con OIS y zoom óptico 3x de 8 MP",
          "Batería de 4.700 mAh, carga inalámbrica y certificación IP68",
          "Colores: Azul, Grafito, Menta y Amarillo"
        ],
        variants: [
          "128 GB - $2.499.000",
          "256 GB - $2.799.000"
        ],
        colors: [
          {
            "name": "Azul",
            "hex": "#A6C2D6"
          },
          {
            "name": "Grafito",
            "hex": "#363839"
          },
          {
            "name": "Menta",
            "hex": "#BCE0D0"
          },
          {
            "name": "Amarillo",
            "hex": "#F5E693"
          }
        ]
      }
    ];

    // Sincronizar catálogo con cambios realizados por el Administrador en localStorage (redcover_cms_state_v9)
    function syncAdminDevices() {
      try {
        const savedCms = localStorage.getItem('redcover_cms_state_v9');
        if (savedCms) {
          const parsed = JSON.parse(savedCms);
          if (Array.isArray(parsed.devices) && parsed.devices.length > 0) {
            allCatalogDevices = parsed.devices;
          }
        }
      } catch (e) {
        console.warn('Error al sincronizar con CMS:', e);
      }
    }
    syncAdminDevices();

    // Helper de formato de moneda COP
    function formatCOP(num) {
      if (typeof num !== 'number') num = parseInt(num, 10) || 0;
      return '$' + Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' COP';
    }

    function calculateInstallment(total) {
      const perMonth = Math.round(total / 24);
      return '$' + perMonth.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' COP / mes';
    }

    // Paletas de acabados y colores por categoría / modelo
    const COLOR_PALETTES = {
      desert: { name: 'Titanio Desierto', hex: '#C5B29F', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXQCduY9KlZvDYMM12SNOKJ-UC7ud1w54GbunUI6a2Q6SQabwiz8Q2kaJBmntthx-YaCV8Wy8kQSKZmqDGQNYE9KcWrlbHdYwS8a_Ik-HauhOP6ewcTQJvWq3bt3UskJGN3TrdEt9BCFmGItcuKAUfBFXsjs8lfmRrz8yRzae409mM-WE221baiPBrvHCkacPhhb7xNklcGToW038Ak9jS7ImnRihPrS4ETqWMiTot3fPVgnVc_FZM' },
      natural: { name: 'Titanio Natural', hex: '#9B968F', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC9Vbp8i7NcqJPqqwjnib7N5kojQ12qGEvJgIy1wgV3-32WO0IHIp3LcK4Ii52b8UHFqKq4nvW7NQozR1cqvE9Qi9YJvFMfEglIWYtutmYXcOCAHk7kKQ1fAZlk8G6cnyTsgxyq8-axeHjd0Kz_VsZNFP_I2DfY1IYtOchlgLNey5Za6e4zt0u21jvBsIQptmckP2q5sEk66EL0qAqhSdjjneDIX9ws4Uhh05RrKjuOfyasw9Bl-f51' },
      white: { name: 'Titanio Blanco', hex: '#E8E8E6', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKpi-7626i_BJoAesODslUPkoHF04It4WQfIRb2gDCzY-XPTt0M4AWO3WivVPvllUKPqKO1qhdw_EkyK6IsQgqWFmrYCyz666iavAdl6p3SM5Rd7J82vr0lZhy3YDHo9sPYN5PQUCyWDPW9pdYh6VzFQp3QVDOIaAfKgJXAz2givYj5_BDYXPsmJsCXvxGgS-JuiYI6ziK3EGAf1dO_3gPjpA3eRj_FrcGJ__DTBAC1ChH96IN4DBt' },
      black: { name: 'Titanio Negro', hex: '#343332', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMv6ybGEqgj4q7JB0905STGqvKkmeSjkOwJKHIsW3lZQs4t7J9z3Amool_EzZPhTuq47-VhCiR1KPVV_-avHCio8xc3fr8wI60m9tDqXziuhwgWSjPM1LTVzemNhlB7eDtEfWXuEjN91U0oRvU3KQv-a9Q-5xFxWdZlqEEJzeVWzKrhgXeEuRV3YEQMRl6YOAUBssA02c0rygPJNmzDND3-L9BBigYBXR_GsW5GtkuUN7mn8VyrNqi' },
      silver: { name: 'Plata Estelar', hex: '#E2E4E5' },
      spacegray: { name: 'Gris Espacial', hex: '#535150' },
      midnight: { name: 'Medianoche', hex: '#2E3642' },
      starlight: { name: 'Blanco Estelar', hex: '#F0EAD6' },
      gold: { name: 'Oro Champán', hex: '#F5E7D0' },
      blue: { name: 'Azul Titanio', hex: '#3B4459' },
      green: { name: 'Verde Salvia', hex: '#879788' },
      crimson: { name: 'Carmesí RedCover', hex: '#EF233C' }
    };

    function getBaseDeviceColorOptions(device) {
      if (!device) return [];

      const id = (device.id || '').toLowerCase();
      const title = (device.title || '').toLowerCase();
      const cat = (device.category || '').toLowerCase();
      const baseImg = device.img;

      // 1. Serie iPhone 11
      if (id.includes('iphone-11-pro') || title.includes('iphone 11 pro')) {
        return [
          { name: 'Gris espacial (Space Gray)', hex: '#4C4B49', img: baseImg },
          { name: 'Plata (Silver)', hex: '#E2E4E1', img: baseImg },
          { name: 'Oro (Gold)', hex: '#FAD7BD', img: baseImg },
          { name: 'Verde noche (Midnight Green)', hex: '#4E5851', img: baseImg }
        ];
      }
      if (id.includes('iphone-11') || title.includes('iphone 11')) {
        return [
          { name: 'Negro (Black)', hex: '#1F2024', img: baseImg },
          { name: 'Blanco (White)', hex: '#F9F6EF', img: baseImg },
          { name: 'Verde (Green - menta pastel)', hex: '#AEE1CD', img: baseImg },
          { name: 'Amarillo (Yellow)', hex: '#FFE680', img: baseImg },
          { name: 'Morado / Malva (Purple)', hex: '#D1CDDA', img: baseImg },
          { name: 'Rojo ((PRODUCT)RED)', hex: '#BA0C2F', img: baseImg }
        ];
      }

      // 2. Serie iPhone 12
      if (id.includes('iphone-12-pro') || title.includes('iphone 12 pro')) {
        return [
          { name: 'Grafito (Graphite)', hex: '#504F4B', img: baseImg },
          { name: 'Plata (Silver)', hex: '#E5E5E2', img: baseImg },
          { name: 'Oro (Gold)', hex: '#F9E5C9', img: baseImg },
          { name: 'Azul pacífico (Pacific Blue)', hex: '#2F4B54', img: baseImg }
        ];
      }
      if (id.includes('iphone-12') || title.includes('iphone 12')) {
        return [
          { name: 'Negro (Black)', hex: '#1D1D1F', img: baseImg },
          { name: 'Blanco (White)', hex: '#F9F6EF', img: baseImg },
          { name: 'Azul (Blue)', hex: '#273C4C', img: baseImg },
          { name: 'Verde (Green)', hex: '#DBEFE1', img: baseImg },
          { name: 'Morado (Purple)', hex: '#BDB7DC', img: baseImg },
          { name: 'Rojo ((PRODUCT)RED)', hex: '#D62934', img: baseImg }
        ];
      }

      // 3. Serie iPhone 13
      if (id.includes('iphone-13-pro') || title.includes('iphone 13 pro')) {
        return [
          { name: 'Grafito (Graphite)', hex: '#54524F', img: baseImg },
          { name: 'Plata (Silver)', hex: '#E9EAE8', img: baseImg },
          { name: 'Oro (Gold)', hex: '#FAE7CF', img: baseImg },
          { name: 'Azul Sierra (Sierra Blue)', hex: '#9BB5CE', img: baseImg },
          { name: 'Verde alpino (Alpine Green)', hex: '#576856', img: baseImg }
        ];
      }
      if (id.includes('iphone-13') || title.includes('iphone 13')) {
        return [
          { name: 'Medianoche (Midnight)', hex: '#1C232E', img: baseImg },
          { name: 'Blanco estelar (Starlight)', hex: '#F8F7F2', img: baseImg },
          { name: 'Azul (Blue)', hex: '#3B6B88', img: baseImg },
          { name: 'Rosa (Pink)', hex: '#FADDD7', img: baseImg },
          { name: 'Verde (Green)', hex: '#3B5240', img: baseImg },
          { name: 'Rojo ((PRODUCT)RED)', hex: '#C82333', img: baseImg }
        ];
      }

      // 4. iPhone 14 / Pro
      if (id.includes('iphone-14-pro') || title.includes('iphone 14 pro')) {
        return [
          { name: 'Negro espacial (Space Black)', hex: '#38363B', img: baseImg },
          { name: 'Plata (Silver)', hex: '#F1F2ED', img: baseImg },
          { name: 'Oro (Gold)', hex: '#F4E8CE', img: baseImg },
          { name: 'Morado oscuro (Deep Purple)', hex: '#483F50', img: baseImg }
        ];
      }
      if (id.includes('iphone-14') || title.includes('iphone 14')) {
        return [
          { name: 'Medianoche (Midnight)', hex: '#1E232A', img: baseImg },
          { name: 'Blanco estelar (Starlight)', hex: '#FAF7F2', img: baseImg },
          { name: 'Azul (Blue)', hex: '#A0B4C7', img: baseImg },
          { name: 'Morado (Purple)', hex: '#E3DFF2', img: baseImg },
          { name: 'Amarillo (Yellow)', hex: '#F9E378', img: baseImg },
          { name: 'Rojo ((PRODUCT)RED)', hex: '#DE263E', img: baseImg }
        ];
      }

      // 5. iPhone 15 / Pro
      if (id.includes('iphone-15-pro') || title.includes('iphone 15 pro')) {
        return [
          { name: 'Titanio negro (Black Titanium)', hex: '#3C3B3A', img: baseImg },
          { name: 'Titanio blanco (White Titanium)', hex: '#E3E4E5', img: baseImg },
          { name: 'Titanio azul (Blue Titanium)', hex: '#3B4454', img: baseImg },
          { name: 'Titanio natural (Natural Titanium)', hex: '#888681', img: baseImg }
        ];
      }
      if (id.includes('iphone-15') || title.includes('iphone 15')) {
        return [
          { name: 'Negro (Black)', hex: '#35393B', img: baseImg },
          { name: 'Azul (Blue)', hex: '#D4E0E6', img: baseImg },
          { name: 'Verde (Green)', hex: '#D3E1D4', img: baseImg },
          { name: 'Amarillo (Yellow)', hex: '#F3E9C4', img: baseImg },
          { name: 'Rosa (Pink)', hex: '#EAD2D4', img: baseImg }
        ];
      }

      // 6. iPhone 16 / Plus / Pro
      if (id === 'iphone-16-pro' || id === 'iphone-16-pro-max' || title.includes('iphone 16 pro')) {
        return [
          { name: 'Titanio negro (Black Titanium)', hex: '#343538', img: COLOR_PALETTES.black.img },
          { name: 'Titanio blanco (White Titanium)', hex: '#E2E3E5', img: COLOR_PALETTES.white.img },
          { name: 'Titanio natural (Natural Titanium)', hex: '#9A958D', img: COLOR_PALETTES.natural.img },
          { name: 'Titanio desierto (Desert Titanium)', hex: '#C5A58A', img: COLOR_PALETTES.desert.img }
        ];
      }
      if (id.includes('iphone-16') || title.includes('iphone 16')) {
        return [
          { name: 'Negro (Black)', hex: '#2F3337', img: baseImg },
          { name: 'Blanco (White)', hex: '#F3F3F5', img: baseImg },
          { name: 'Rosa (Pink)', hex: '#EA8CA5', img: baseImg },
          { name: 'Verde azulado (Teal)', hex: '#84BDAC', img: baseImg },
          { name: 'Ultramarino (Ultramarine)', hex: '#4B6BB5', img: baseImg }
        ];
      }

      // 7. iPhone 17 / Air / Pro
      if (id.includes('iphone-17-air') || title.includes('iphone 17 air')) {
        return [
          { name: 'Azul cielo (Sky Blue)', hex: '#87CEEB', img: baseImg },
          { name: 'Dorado claro (Light Gold)', hex: '#F5E6AB', img: baseImg },
          { name: 'Blanco nube (Cloud White)', hex: '#F5F6F8', img: baseImg },
          { name: 'Negro espacial (Space Black)', hex: '#2B2D42', img: baseImg }
        ];
      }
      if (id.includes('iphone-17-pro') || title.includes('iphone 17 pro')) {
        return [
          { name: 'Naranja cósmico (Cosmic Orange)', hex: '#E05A2B', img: baseImg },
          { name: 'Azul oscuro (Dark Blue)', hex: '#1E3A8A', img: baseImg },
          { name: 'Plata (Silver)', hex: '#E2E8F0', img: baseImg }
        ];
      }
      if (id.includes('iphone-17') || title.includes('iphone 17')) {
        return [
          { name: 'Lavanda (Lavender)', hex: '#C8BFE7', img: baseImg },
          { name: 'Verde salvia (Sage)', hex: '#9EAB9D', img: baseImg },
          { name: 'Azul neblina (Mist Blue)', hex: '#A7BED3', img: baseImg },
          { name: 'Blanco (White)', hex: '#F8F9FA', img: baseImg },
          { name: 'Negro (Black)', hex: '#212529', img: baseImg }
        ];
      }

      // 8. iPhone 18 / Duo
      if (id.includes('iphone-duo') || id.includes('fold') || title.includes('duo')) {
        return [
          { name: 'Blanco estelar (Starlight)', hex: '#F8FAFC', img: baseImg },
          { name: 'Cielo nocturno (Night Sky)', hex: '#0F172A', img: baseImg }
        ];
      }
      if (id.includes('iphone-18') || title.includes('iphone 18')) {
        return [
          { name: 'Negro carbón (Black)', hex: '#18181B', img: baseImg },
          { name: 'Plata (Silver)', hex: '#E4E4E7', img: baseImg },
          { name: 'Azul glaciar (Glacier)', hex: '#7DD3FC', img: baseImg },
          { name: 'Borgoña (Burgundy)', hex: '#831843', img: baseImg }
        ];
      }

      // 9. MacBooks
      if (id.includes('macbook-neo') || title.includes('macbook neo')) {
        return [
          { name: 'Plata (Silver)', hex: '#CBD5E1', img: baseImg },
          { name: 'Rosa nube (Cloud Pink)', hex: '#F472B6', img: baseImg },
          { name: 'Cítrico (Citrus)', hex: '#FBBF24', img: baseImg },
          { name: 'Índigo (Indigo)', hex: '#6366F1', img: baseImg }
        ];
      }
      if (id.includes('macbook-air') || title.includes('macbook air')) {
        return [
          { name: 'Azul cielo (Sky Blue)', hex: '#93C5FD', img: baseImg },
          { name: 'Medianoche (Midnight)', hex: '#1E293B', img: baseImg },
          { name: 'Blanco estelar (Starlight)', hex: '#F1F5F9', img: baseImg },
          { name: 'Plata (Silver)', hex: '#E2E8F0', img: baseImg }
        ];
      }
      if (id.includes('macbook-pro') || title.includes('macbook pro')) {
        return [
          { name: 'Negro espacial (Space Black)', hex: '#1E1E24', img: baseImg },
          { name: 'Plata (Silver)', hex: '#E2E8F0', img: baseImg }
        ];
      }

      // 10. AirPods
      if (cat === 'airpods' || id.includes('airpods') || title.includes('airpods')) {
        return [
          { name: 'Blanco (White)', hex: '#FFFFFF', img: baseImg }
        ];
      }

      // 11. Apple Watch
      if (id.includes('ultra') || title.includes('ultra')) {
        return [
          { name: 'Titanio natural (Natural Titanium)', hex: '#A8A29E', img: baseImg },
          { name: 'Titanio negro (Black Titanium)', hex: '#1C1917', img: baseImg }
        ];
      }
      if (cat === 'watch' || id.includes('watch') || title.includes('watch') || title.includes('serie')) {
        return [
          { name: 'Aluminio Negro azabache (Jet Black)', hex: '#0A0A0A', img: baseImg },
          { name: 'Aluminio Oro rosa (Rose Gold)', hex: '#E8B4B8', img: baseImg },
          { name: 'Aluminio Plata (Silver)', hex: '#E2E8F0', img: baseImg },
          { name: 'Aluminio Gris espacial (Space Grey)', hex: '#4A4E69', img: baseImg },
          { name: 'Titanio Natural (Natural)', hex: '#A8A29E', img: baseImg },
          { name: 'Titanio Oro (Gold)', hex: '#D4AF37', img: baseImg },
          { name: 'Titanio Pizarra (Slate)', hex: '#475569', img: baseImg }
        ];
      }

      // 12. Samsung
      if (id.includes('s26') || title.includes('s26')) {
        return [
          { name: 'Violeta Cobalto (Cobalt Violet)', hex: '#581C87', img: baseImg },
          { name: 'Azul Cielo (Sky Blue)', hex: '#38BDF8', img: baseImg },
          { name: 'Negro (Black)', hex: '#18181B', img: baseImg },
          { name: 'Blanco (White)', hex: '#F8FAFC', img: baseImg },
          { name: 'Gris (Gray)', hex: '#64748B', img: baseImg },
          { name: 'Oro Rosa (Pink Gold)', hex: '#F43F5E', img: baseImg }
        ];
      }
      if (id.includes('s25') || title.includes('s25')) {
        return [
          { name: 'Titanio Negro (Titanium Black)', hex: '#18181B', img: baseImg },
          { name: 'Titanio Gris (Titanium Gray)', hex: '#71717A', img: baseImg },
          { name: 'Titanio Plata Azul (Titanium Silverblue)', hex: '#94A3B8', img: baseImg },
          { name: 'Titanio Blanco Plata (Titanium Whitesilver)', hex: '#F1F5F9', img: baseImg },
          { name: 'Titanio Negro Intenso (Titanium Jetblack)', hex: '#09090B', img: baseImg },
          { name: 'Titanio Verde Jade (Titanium Jadegreen)', hex: '#059669', img: baseImg },
          { name: 'Titanio Oro Rosa (Titanium Pinkgold)', hex: '#FB7185', img: baseImg }
        ];
      }

      // Fallback predeterminado si el dispositivo trae colores propios en el catálogo
      if (Array.isArray(device.colors) && device.colors.length > 0) {
        return device.colors.map(c => ({
          name: c.name,
          hex: c.hex,
          img: c.img || baseImg
        }));
      }

      return [
        { name: 'Negro (Black)', hex: '#18181B', img: baseImg },
        { name: 'Plata (Silver)', hex: '#E4E4E7', img: baseImg }
      ];
    }

    function applyCustomColorImages(rawColors, device) {
      if (!Array.isArray(rawColors) || !device) return rawColors || [];
      return rawColors.map((c, idx) => {
        let custom = null;
        if (Array.isArray(device.colorImages) && device.colorImages[idx]) {
          custom = device.colorImages[idx];
        } else if (device.colorImages && typeof device.colorImages === 'object' && device.colorImages[c.name]) {
          custom = device.colorImages[c.name];
        } else if (Array.isArray(device.colors) && device.colors[idx] && device.colors[idx].img) {
          custom = device.colors[idx].img;
        }
        return {
          name: c.name,
          hex: c.hex,
          img: custom || c.img || device.img
        };
      });
    }

    function getDeviceColorOptions(device) {
      const baseColors = getBaseDeviceColorOptions(device);
      return applyCustomColorImages(baseColors, device);
    }

    function parseDeviceVariants(device) {
      if (Array.isArray(device.variants) && device.variants.length > 0) {
        return device.variants.map((vStr, idx) => {
          let label = vStr;
          let price = device.price;
          const matchPrice = vStr.match(/\$([\d.]+)/);
          if (matchPrice) {
            price = parseInt(matchPrice[1].replace(/\./g, ''), 10);
            label = vStr.replace(/\s*-\s*\$[\d.]+(\s*COP)?/i, '').trim();
          } else {
            price = Math.round(device.price * (1 + idx * 0.12));
          }
          return { label, price, raw: vStr };
        });
      }
      return [
        { label: 'Versión Estándar', price: device.price, raw: '' }
      ];
    }

    // Estado activo del producto configurado
    let currentDevice = null;
    let deviceVariants = [];
    let deviceColors = [];
    let selectedVariantIdx = 0;
    let selectedColorIdx = 0;

    const productState = {
      basePrice: 4999000,
      tradeInDiscount: 0,
      paymentMode: 'cash',
      tradeIn: {
        active: false,
        deviceText: '',
        baseValue: 0,
        batteryDeduction: 0,
        batteryLabel: '≥ 84% (Precio máximo)',
        conditionFactor: 1.0,
        conditionLabel: 'Impecable',
        finalDiscount: 0
      },
      bagItems: []
    };

    // Cargar Carrito desde localStorage (unificado con index.html y catalogo.html)
    function loadSavedCart() {
      try {
        if (typeof readUnifiedCart === 'function') {
          productState.bagItems = readUnifiedCart();
          return;
        }
        const saved = localStorage.getItem('redcover_cart');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            productState.bagItems = parsed.map(item => ({
              title: item.title || item.name,
              name: item.title || item.name,
              price: item.price,
              qty: item.qty || item.quantity || 1,
              quantity: item.qty || item.quantity || 1,
              img: item.img
            }));
          }
        }
      } catch (e) {
        console.warn('Error al leer redcover_cart:', e);
      }
    }

    function syncCartToStorage() {
      try {
        if (typeof writeUnifiedCart === 'function') {
          productState.bagItems = writeUnifiedCart(productState.bagItems);
          return;
        }
        const toSave = productState.bagItems.map(item => ({
          title: item.title || item.name,
          name: item.name || item.title,
          price: item.price,
          qty: item.qty || item.quantity || 1,
          quantity: item.qty || item.quantity || 1,
          img: item.img
        }));
        localStorage.setItem('redcover_cart', JSON.stringify(toSave));
      } catch (e) {
        console.warn('Error guardando en redcover_cart:', e);
      }
    }

    // Inicializar Configuración del Producto basado en URL (?id=...)
    function initProductConfigurator() {
      loadSavedCart();

      const params = new URLSearchParams(window.location.search);
      let reqId = params.get('id');
      if (!reqId) {
        try {
          reqId = localStorage.getItem('redcover_selected_device_id');
        } catch (e) {}
      }

      currentDevice = allCatalogDevices.find(d => d.id === reqId);
      if (!currentDevice) {
        // Fallback default: iPhone 18 Pro Max o iPhone 16 Pro o primer producto
        currentDevice = allCatalogDevices.find(d => d.id === 'iphone-18-pro-max') || allCatalogDevices.find(d => d.id === 'iphone-16-pro') || allCatalogDevices[0];
      }

      // Guardar de inmediato el ID activo en localStorage y actualizar la URL sin recargar
      try {
        localStorage.setItem('redcover_selected_device_id', currentDevice.id);
        const currentUrl = new URL(window.location.href);
        if (currentUrl.searchParams.get('id') !== currentDevice.id) {
          currentUrl.searchParams.set('id', currentDevice.id);
          window.history.replaceState({}, '', currentUrl.toString());
        }
      } catch (e) {}

      const prevDeviceId = currentDevice ? currentDevice.id : null;
      const prevColorIdx = selectedColorIdx;
      const prevVariantIdx = selectedVariantIdx;

      deviceVariants = parseDeviceVariants(currentDevice);
      deviceColors = getDeviceColorOptions(currentDevice);
      selectedVariantIdx = (prevDeviceId === currentDevice.id && prevVariantIdx < deviceVariants.length) ? prevVariantIdx : 0;
      selectedColorIdx = (prevDeviceId === currentDevice.id && prevColorIdx < deviceColors.length) ? prevColorIdx : 0;

      populateQuickSwitcher();
      renderConfiguratorUI();
      renderSiblingModels();
      renderEngineeringSpecs();
      renderRelatedDevices();
      renderRecommendedAccessories();
      updatePrices();
      updateCartDrawerUI();
    }

    function switchConfiguredProduct(newId) {
      if (!newId) return;
      try {
        localStorage.setItem('redcover_selected_device_id', newId);
      } catch (e) {}
      const url = new URL(window.location.href);
      url.searchParams.set('id', newId);
      window.location.href = url.toString();
    }

    let activeSwitcherCategory = 'all';

    function filterSwitcherCategory(cat) {
      activeSwitcherCategory = cat;
      document.querySelectorAll('.cat-pill-btn').forEach(btn => {
        const bCat = btn.getAttribute('data-cat');
        if (bCat === cat) {
          btn.className = "cat-pill-btn px-3 py-1 rounded-full text-[11px] font-bold bg-primary text-white shadow-xs transition-all";
        } else {
          btn.className = "cat-pill-btn px-3 py-1 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all";
        }
      });
      populateQuickSwitcher();
    }

    function updateSwitcherCategoryCounts() {
      const counts = { all: allCatalogDevices.length };
      allCatalogDevices.forEach(d => {
        const cat = (d.category || '').toLowerCase();
        if (cat) counts[cat] = (counts[cat] || 0) + 1;
      });
      const labelMap = {
        all: 'Todos',
        iphone: 'iPhone',
        samsung: 'Samsung',
        airpods: 'AirPods',
        watch: 'Watch',
        mac: 'Mac',
        ipad: 'iPad',
        gafas: 'Gafas'
      };
      document.querySelectorAll('.cat-pill-btn').forEach(btn => {
        const cat = btn.getAttribute('data-cat');
        if (cat && labelMap[cat]) {
          btn.textContent = `${labelMap[cat]} (${counts[cat] || 0})`;
        }
      });
    }

    function populateQuickSwitcher() {
      updateSwitcherCategoryCounts();
      const select = document.getElementById('quick-device-switcher');
      if (!select) return;

      const filtered = activeSwitcherCategory === 'all'
        ? allCatalogDevices
        : allCatalogDevices.filter(d => d.category === activeSwitcherCategory);

      const grouped = {};
      filtered.forEach(d => {
        const cat = (d.category || 'otros').toUpperCase();
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(d);
      });

      let optionsHtml = '';
      for (const cat in grouped) {
        optionsHtml += `<optgroup label="Categoría: ${cat}">`;
        grouped[cat].forEach(d => {
          const isSel = d.id === currentDevice.id ? 'selected' : '';
          const cTag = typeof getDeviceCondition === 'function' ? getDeviceCondition(d) : null;
          const cTxt = cTag === 'exhibicion' ? ' • Exhibición' : (cTag === 'nuevo' ? ' • Nuevo' : '');
          optionsHtml += `<option value="${d.id}" ${isSel}>${d.title}${cTxt} — ${formatCOP(d.price)}</option>`;
        });
        optionsHtml += `</optgroup>`;
      }
      select.innerHTML = optionsHtml;
    }

    function renderConfiguratorUI() {
      // Dynamic Page Title
      document.title = `${currentDevice.title} - Configuración Oficial RedCover Colombia`;

      // Titles and Badges
      const stickyTitle = document.getElementById('sticky-title');
      const stickyBadge = document.getElementById('sticky-badge');
      const configCategoryTag = document.getElementById('config-category-tag');
      const configMainTitle = document.getElementById('config-main-title');
      const configShortDesc = document.getElementById('config-short-desc');
      const heroBadgePill = document.getElementById('hero-badge-pill');
      const heroBadgeText = document.getElementById('hero-badge-text');
      const heroBottomSpec1 = document.getElementById('hero-bottom-spec-1');
      const heroBottomSpec2 = document.getElementById('hero-bottom-spec-2');

      if (stickyTitle) stickyTitle.innerText = currentDevice.title;
      if (stickyBadge) stickyBadge.innerText = currentDevice.badge || 'Garantía Oficial';
      if (configCategoryTag) configCategoryTag.innerText = `Configuración • ${(currentDevice.category || 'Dispositivo').toUpperCase()}`;
      const condBadgeHtml = typeof renderConditionBadge === 'function' ? renderConditionBadge(currentDevice) : '';
      const heroCondPill = document.getElementById('hero-condition-pill');
      const configCondPill = document.getElementById('config-condition-pill');
      if (heroCondPill) heroCondPill.innerHTML = condBadgeHtml;
      if (configCondPill) configCondPill.innerHTML = condBadgeHtml;
      if (configMainTitle) configMainTitle.innerText = `Elige tu nuevo ${currentDevice.title}.`;
      if (configShortDesc) configShortDesc.innerText = currentDevice.shortDesc || '';
      if (heroBadgeText) heroBadgeText.innerText = currentDevice.badge || 'En Stock';
      if (heroBottomSpec1 && currentDevice.specs && currentDevice.specs[0]) {
        heroBottomSpec1.innerText = currentDevice.specs[0];
      }
      if (heroBottomSpec2 && currentDevice.specs && currentDevice.specs[1]) {
        heroBottomSpec2.innerText = currentDevice.specs[1];
      }

      // Render Finish Swatches
      const swatchesContainer = document.getElementById('swatches-container');
      if (swatchesContainer) {
        swatchesContainer.innerHTML = deviceColors.map((col, idx) => {
          const isAct = idx === selectedColorIdx;
          return `
            <button class="flex flex-col items-center p-3 rounded-2xl ${isAct ? 'border-2 border-primary bg-white crimson-border-glow' : 'border border-gray-200 bg-white hover:border-gray-400'} transition-all text-center shadow-sm" id="swatch-${idx}" onclick="selectColorIdx(${idx})" type="button">
              <span class="w-8 h-8 rounded-full border border-gray-300 shadow-inner mb-1.5" style="background-color: ${col.hex};"></span>
              <span class="text-[11px] font-mono ${isAct ? 'text-gray-900 font-bold' : 'text-gray-700 font-medium'} truncate w-full">${col.name.split(' ')[0]}</span>
            </button>
          `;
        }).join('');
      }

      // Render Gallery Thumbs
      const thumbsContainer = document.getElementById('gallery-thumbs-container');
      if (thumbsContainer) {
        thumbsContainer.innerHTML = deviceColors.map((col, idx) => {
          const imgSrc = col.img || currentDevice.img;
          const isAct = idx === selectedColorIdx;
          return `
            <button class="gallery-thumb ${isAct ? 'border-2 border-primary active' : 'border border-gray-200'} rounded-2xl p-2 bg-white transition-all hover:border-primary shadow-sm text-center" onclick="selectColorIdx(${idx})">
              <img class="w-full h-16 object-contain rounded-xl bg-gray-50" alt="${col.name}" src="${imgSrc}"/>
              <span class="block text-center text-[10px] font-mono text-gray-800 mt-1.5 ${isAct ? 'font-bold' : 'font-medium'} truncate">${col.name.split(' ')[0]}</span>
            </button>
          `;
        }).join('');
      }

      // Render Storage / Versions
      const storageContainer = document.getElementById('storage-container');
      if (storageContainer) {
        storageContainer.innerHTML = deviceVariants.map((v, idx) => {
          const isAct = idx === selectedVariantIdx;
          return `
            <button class="storage-btn p-4 rounded-2xl ${isAct ? 'border-2 border-primary bg-white crimson-border-glow' : 'border border-gray-200 bg-white hover:border-gray-400'} text-left transition-all shadow-sm" id="storage-btn-${idx}" onclick="selectVariantIdx(${idx})" type="button">
              <p class="text-base font-bold text-gray-900 leading-snug">${v.label}</p>
              <p class="text-xs ${isAct ? 'text-primary font-bold' : 'text-gray-600 font-medium'} mt-1">${formatCOP(v.price)}</p>
            </button>
          `;
        }).join('');
      }

      // Apply initial color visual
      const activeColor = deviceColors[selectedColorIdx] || deviceColors[0];
      const activeImg = activeColor.img || currentDevice.img;
      const heroImg = document.getElementById('hero-main-device-image');
      const heroFinishTag = document.getElementById('hero-finish-tag');
      const selectedColorName = document.getElementById('selected-color-name');

      if (heroImg) {
        heroImg.src = activeImg;
        heroImg.classList.remove('opacity-0');
      }
      if (heroFinishTag) heroFinishTag.innerText = activeColor.name;
      if (selectedColorName) selectedColorName.innerText = activeColor.name;
    }

    function selectColorIdx(index) {
      if (!deviceColors[index]) return;
      selectedColorIdx = index;
      const col = deviceColors[index];
      const activeImg = col.img || currentDevice.img;

      const heroImg = document.getElementById('hero-main-device-image');
      const heroFinishTag = document.getElementById('hero-finish-tag');
      const selectedColorName = document.getElementById('selected-color-name');
      const stageGlow = document.getElementById('hero-stage-glow');

      if (heroImg) {
        heroImg.src = activeImg;
        heroImg.classList.remove('opacity-0');
        // Efecto visual al cambiar de color: resplandor suave basado en el color hex seleccionado
        if (stageGlow && col.hex) {
          stageGlow.style.background = `radial-gradient(circle at center, ${col.hex}33 0%, rgba(255,255,255,0) 70%)`;
        }
      }
      if (heroFinishTag) heroFinishTag.innerText = col.name;
      if (selectedColorName) selectedColorName.innerText = col.name;

      deviceColors.forEach((c, i) => {
        const sw = document.getElementById('swatch-' + i);
        if (sw) {
          if (i === index) {
            sw.className = "flex flex-col items-center p-3 rounded-2xl border-2 border-primary bg-white transition-all text-center crimson-border-glow shadow-sm";
          } else {
            sw.className = "flex flex-col items-center p-3 rounded-2xl border border-gray-200 bg-white hover:border-gray-400 transition-all text-center shadow-sm";
          }
        }
      });

      document.querySelectorAll('.gallery-thumb').forEach((thumb, i) => {
        if (i === index) {
          thumb.classList.add('border-primary', 'active');
          thumb.classList.remove('border-gray-200');
        } else {
          thumb.classList.remove('border-primary', 'active');
          thumb.classList.add('border-gray-200');
        }
      });

      updatePrices();
    }

    function changeHeroImage(index, colorName) {
      selectColorIdx(index);
    }

    function selectVariantIdx(index) {
      if (!deviceVariants[index]) return;
      selectedVariantIdx = index;

      deviceVariants.forEach((v, i) => {
        const btn = document.getElementById('storage-btn-' + i);
        if (btn) {
          if (i === index) {
            btn.className = "storage-btn p-4 rounded-2xl border-2 border-primary bg-white text-left transition-all crimson-border-glow shadow-sm";
          } else {
            btn.className = "storage-btn p-4 rounded-2xl border border-gray-200 bg-white text-left hover:border-gray-400 transition-all shadow-sm";
          }
        }
      });

      updatePrices();
    }

    // Render Sibling Models (Desactivado según el nuevo flujo que inicia directo en Color)
    function renderSiblingModels() {}

    function renderEngineeringSpecs() {
      const grid = document.getElementById('engineering-specs-grid');
      const engTitle = document.getElementById('eng-title');
      const engBadge = document.getElementById('eng-badge');
      if (!grid) return;

      if (engTitle) engTitle.innerText = `Especificaciones Técnicas: ${currentDevice.title}`;
      if (engBadge) engBadge.innerText = `Ingeniería ${(currentDevice.category || '').toUpperCase()} 2026`;

      const specs = currentDevice.specs || [
        'Arquitectura de última generación con alto rendimiento y eficiencia',
        'Pantalla de alta resolución y reproducción de color profesional',
        'Batería optimizada para autonomía de larga duración para todo el día',
        'Garantía oficial y soporte técnico directo en Colombia'
      ];

      const icons = ['memory', 'photo_camera', 'shield', 'battery_charging_full', 'wifi', 'speed'];

      grid.innerHTML = specs.map((spec, i) => {
        const icon = icons[i % icons.length];
        return `
          <div class="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 flex flex-col justify-between shadow-sm hover:border-primary/50 transition-all">
            <div class="space-y-2.5">
              <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0">
                  <span class="material-symbols-outlined text-[20px]">${icon}</span>
                </div>
                <h4 class="text-xs sm:text-sm font-bold text-gray-900 leading-snug">Característica ${i + 1}</h4>
              </div>
              <p class="text-xs text-gray-600 leading-relaxed">${spec}</p>
            </div>
            <div class="mt-3 pt-2.5 border-t border-gray-100 text-[10px] font-mono text-primary font-bold flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">verified</span> Oficial RedCover
            </div>
          </div>
        `;
      }).join('');
    }

    function renderRelatedDevices() {
      const grid = document.getElementById('related-devices-grid');
      const title = document.getElementById('related-category-title');
      if (!grid) return;

      if (title) title.innerText = `Más productos en ${(currentDevice.category || 'tienda').toUpperCase()}`;

      const related = allCatalogDevices
        .filter(d => d.id !== currentDevice.id && d.category === currentDevice.category)
        .slice(0, 4);

      if (related.length === 0) {
        grid.innerHTML = allCatalogDevices.slice(0, 4).map(renderSmallCard).join('');
      } else {
        grid.innerHTML = related.map(renderSmallCard).join('');
      }
    }

    function renderRecommendedAccessories() {
      const grid = document.getElementById('recommended-accessories-grid');
      if (!grid) return;

      const sourceList = (cmsData && Array.isArray(cmsData.accessories) && cmsData.accessories.length > 0)
        ? cmsData.accessories
        : (typeof allCatalogAccessories !== 'undefined' && Array.isArray(allCatalogAccessories) ? allCatalogAccessories : []);

      if (!sourceList.length) {
        grid.innerHTML = '<p class="col-span-full text-xs text-gray-500">No hay accesorios disponibles en este momento.</p>';
        return;
      }

      const cat = (currentDevice && currentDevice.category ? currentDevice.category : '').toLowerCase();
      const sorted = [...sourceList].sort((a, b) => {
        const aMatch = (cat === 'ipad' && a.category === 'pencil') || (cat === 'iphone' && a.category !== 'pencil') ? 0 : 1;
        const bMatch = (cat === 'ipad' && b.category === 'pencil') || (cat === 'iphone' && b.category !== 'pencil') ? 0 : 1;
        return aMatch - bMatch;
      });

      grid.innerHTML = sorted.slice(0, 4).map(acc => {
        const safeTitle = String(acc.title || '').replace(/'/g, "\\'");
        const safeImg = String(acc.img || 'assets/img/magsafe.png').replace(/'/g, "\\'");
        return `
          <div class="bg-white p-5 rounded-3xl border border-gray-200 flex flex-col justify-between shadow-sm hover:border-primary/50 hover:shadow-md transition-all group">
            <div class="space-y-3.5">
              <div class="w-full h-40 rounded-2xl bg-white border border-gray-100 flex items-center justify-center p-3 overflow-hidden relative">
                ${acc.badge ? `<span class="absolute top-2 left-2 z-10 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md border border-gray-200 text-gray-700 text-[10px] font-bold shadow-2xs">${acc.badge}</span>` : ''}
                <img decoding="async" onerror="this.onerror=null; this.src='assets/img/magsafe.png';" class="max-h-full max-w-full object-contain transition-transform group-hover:scale-105 duration-300" alt="${acc.title}" src="${acc.img || 'assets/img/magsafe.png'}"/>
              </div>
              <div>
                <span class="text-[10px] font-mono text-primary font-bold uppercase">${acc.category || 'Accesorio'}</span>
                <h4 class="text-sm font-bold text-gray-900 mt-0.5 line-clamp-2">${acc.title}</h4>
                <p class="text-xs text-gray-500 mt-1 line-clamp-2">${acc.desc || acc.compat || ''}</p>
              </div>
            </div>
            <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
              <span class="text-sm font-extrabold text-gray-900">${formatCOP(acc.price)}</span>
              <button type="button" class="px-3.5 py-2 rounded-full bg-gray-100 hover:bg-primary hover:text-white text-gray-900 text-xs font-bold transition-all flex items-center gap-1 shrink-0" onclick="addAccessoryToBag('${safeTitle}', ${Number(acc.price) || 0}, '${safeImg}')">
                <span class="material-symbols-outlined text-[15px]">add</span> Añadir
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderSmallCard(dev) {
      return `
        <div class="rounded-3xl bg-white p-4 flex flex-col justify-between border border-gray-200 hover:border-primary/60 transition-all shadow-sm group">
          <div>
            <div class="relative h-36 rounded-2xl bg-white border border-gray-100 flex items-center justify-center p-3 mb-3 cursor-pointer overflow-hidden" onclick="switchConfiguredProduct('${dev.id}')">
              ${typeof renderConditionBadge === 'function' ? renderConditionBadge(dev, 'absolute top-2 left-2 z-10 pointer-events-none') : ''}
              <img src="${dev.img}" class="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300" alt="${dev.title}">
            </div>
            <span class="text-[10px] font-mono uppercase tracking-wider text-primary font-bold">${dev.badge || 'Oficial'}</span>
            <h4 class="text-xs font-bold text-gray-900 mt-1 leading-snug line-clamp-1 cursor-pointer hover:text-primary" onclick="switchConfiguredProduct('${dev.id}')">${dev.title}</h4>
            <p class="text-[11px] text-gray-500 mt-1 line-clamp-2">${dev.shortDesc || ''}</p>
          </div>
          <div class="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between">
            <div>
              <span class="text-[10px] text-gray-400 block">Desde:</span>
              <span class="text-xs font-extrabold text-gray-900">${formatCOP(dev.price)}</span>
            </div>
            <button type="button" onclick="switchConfiguredProduct('${dev.id}')" class="px-3 py-1.5 rounded-full crimson-btn text-white text-[10px] font-bold shadow-sm flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">tune</span> Configurar
            </button>
          </div>
        </div>
      `;
    }

    // Actualización de Precios reactiva
    function updatePrices() {
      if (!currentDevice) return;

      const activeVariant = deviceVariants[selectedVariantIdx] || { price: currentDevice.price, label: 'Base' };
      const rawPrice = activeVariant.price;
      productState.basePrice = rawPrice;
      const finalPrice = Math.max(0, rawPrice - productState.tradeInDiscount);

      const finalPriceTag = document.getElementById('final-price-tag');
      const stickyPrice = document.getElementById('sticky-price');
      const stickyTitle = document.getElementById('sticky-title');

      if (finalPriceTag) finalPriceTag.innerText = formatCOP(finalPrice);
      if (stickyPrice) stickyPrice.innerText = formatCOP(finalPrice);
      
      const activeColor = deviceColors[selectedColorIdx] || { name: '' };
      if (stickyTitle) stickyTitle.innerText = `${currentDevice.title} (${activeVariant.label}, ${activeColor.name})`;

      // Actualizar estado del botón de acción según Plan Canje y Modo de Pago
      updateActionButtonState();
    }

    function updateActionButtonState() {
      const presencialBanner = document.getElementById('tradein-presencial-banner');
      const actionBtn = document.getElementById('primary-action-btn');
      const actionText = document.getElementById('primary-action-text');
      const actionIcon = document.getElementById('primary-action-icon');

      if (productState.tradeIn && productState.tradeIn.active) {
        // REGLA OBLIGATORIA: Si se entrega un teléfono, no se puede añadir a la bolsa directa.
        // La entrega física y peritaje se hace en oficinas en Bogotá y se coordina por WhatsApp.
        if (presencialBanner) presencialBanner.classList.remove('hidden');
        if (actionBtn) {
          actionBtn.className = "w-full py-4 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider transition-all transform hover:scale-[1.01]";
        }
        if (actionText) actionText.innerText = "Coordinar Canje y Pedido por WhatsApp";
        if (actionIcon) actionIcon.innerText = "chat";
      } else {
        if (presencialBanner) presencialBanner.classList.add('hidden');
        if (productState.paymentMode === 'financing') {
          if (actionBtn) {
            actionBtn.className = "w-full py-4 px-6 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider transition-all transform hover:scale-[1.01]";
          }
          if (actionText) actionText.innerText = "Solicitar Financiación por WhatsApp";
          if (actionIcon) actionIcon.innerText = "chat";
        } else {
          if (actionBtn) {
            actionBtn.className = "w-full py-4 px-6 rounded-full crimson-btn text-white text-sm font-bold shadow-lg flex items-center justify-center gap-2 uppercase tracking-wider transition-all";
          }
          if (actionText) actionText.innerText = "Añadir a la bolsa RedCover";
          if (actionIcon) actionIcon.innerText = "shopping_bag";
        }
      }
    }

    // ==========================================
    // PLAN CANJE CON BATERÍA Y ESTADO
    // ==========================================
    function toggleTradeIn(enable) {
      const drawer = document.getElementById('tradein-drawer');
      const yesBtn = document.getElementById('tradein-yes');
      const noBtn = document.getElementById('tradein-no');

      productState.tradeIn.active = enable;
      if (enable) {
        if (drawer) drawer.classList.remove('hidden');
        if (yesBtn) yesBtn.className = "py-2.5 px-3 rounded-xl border-2 border-primary bg-white text-xs text-primary font-bold transition-all text-center crimson-border-glow shadow-sm";
        if (noBtn) noBtn.className = "py-2.5 px-3 rounded-xl border border-gray-200 text-xs font-medium text-gray-700 bg-gray-50 hover:border-primary transition-all text-center";
        calculateTradeInDiscount();
      } else {
        if (drawer) drawer.classList.add('hidden');
        productState.tradeInDiscount = 0;
        productState.tradeIn.finalDiscount = 0;
        if (noBtn) noBtn.className = "py-2.5 px-3 rounded-xl border-2 border-primary bg-white text-xs text-primary font-bold transition-all text-center crimson-border-glow shadow-sm";
        if (yesBtn) yesBtn.className = "py-2.5 px-3 rounded-xl border border-gray-200 text-xs font-medium text-gray-700 bg-gray-50 hover:border-primary transition-all text-center";
        updatePrices();
      }
      updateActionButtonState();
    }

    function selectTradeInBattery(btnEl, deduction, label) {
      document.querySelectorAll('.tradein-battery-btn').forEach(b => {
        b.classList.remove('border-primary', 'text-primary', 'border-2', 'bg-white', 'shadow-sm');
        b.classList.add('border-gray-200', 'bg-gray-50', 'text-gray-700', 'border');
      });
      btnEl.classList.remove('border-gray-200', 'bg-gray-50', 'text-gray-700', 'border');
      btnEl.classList.add('border-primary', 'text-primary', 'border-2', 'bg-white', 'shadow-sm');

      productState.tradeIn.batteryDeduction = parseInt(deduction, 10) || 0;
      productState.tradeIn.batteryLabel = label;
      const tag = document.getElementById('tradein-battery-tag');
      if (tag) tag.innerText = label;
      calculateTradeInDiscount();
    }

    function selectTradeInCondition(btnEl, factor, label) {
      document.querySelectorAll('.tradein-cond-btn').forEach(b => {
        b.classList.remove('border-primary', 'text-primary', 'border-2', 'bg-white', 'shadow-sm');
        b.classList.add('border-gray-200', 'bg-gray-50', 'text-gray-700', 'border');
      });
      btnEl.classList.remove('border-gray-200', 'bg-gray-50', 'text-gray-700', 'border');
      btnEl.classList.add('border-primary', 'text-primary', 'border-2', 'bg-white', 'shadow-sm');

      productState.tradeIn.conditionFactor = factor;
      productState.tradeIn.conditionLabel = label;
      const tag = document.getElementById('tradein-condition-tag');
      if (tag) tag.innerText = label;
      calculateTradeInDiscount();
    }

    function calculateTradeInDiscount() {
      const select = document.getElementById('tradein-device-select');
      if (!select) return;
      const baseVal = parseInt(select.value, 10) || 0;
      productState.tradeIn.baseValue = baseVal;
      productState.tradeIn.deviceText = select.options[select.selectedIndex] ? select.options[select.selectedIndex].text : '';

      const badge = document.getElementById('tradein-applied-badge');

      if (baseVal > 0 && productState.tradeIn.active) {
        const discount = typeof calculateRetomaValue === 'function'
          ? calculateRetomaValue(baseVal, productState.tradeIn.batteryDeduction, productState.tradeIn.conditionFactor)
          : Math.max(0, Math.round(baseVal * productState.tradeIn.conditionFactor) - (productState.tradeIn.batteryDeduction || 0));
        productState.tradeInDiscount = discount;
        productState.tradeIn.finalDiscount = discount;
        if (badge) badge.innerText = `-${formatCOP(discount)}`;
        showToast("Plan Canje Actualizado", `Descuento estimado de ${formatCOP(discount)} por tu equipo.`);
      } else {
        productState.tradeInDiscount = 0;
        productState.tradeIn.finalDiscount = 0;
        if (badge) badge.innerText = `-$0 COP`;
      }
      updatePrices();
    }

    // ==========================================
    // FORMA DE PAGO: CONTADO VS FINANCIACIÓN
    // ==========================================
    function setPaymentMode(mode) {
      productState.paymentMode = mode;
      const cashBtn = document.getElementById('pay-mode-cash');
      const financingBtn = document.getElementById('pay-mode-financing');
      const checkCash = document.getElementById('icon-check-cash');
      const checkFinancing = document.getElementById('icon-check-financing');
      const noticeBox = document.getElementById('financing-notice-box');

      if (mode === 'financing') {
        if (cashBtn) cashBtn.className = "p-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-700 text-xs font-semibold transition-all text-left flex flex-col justify-between";
        if (financingBtn) financingBtn.className = "p-3 rounded-xl border-2 border-emerald-600 bg-white text-emerald-700 text-xs font-bold transition-all text-left flex flex-col justify-between shadow-sm";
        if (checkCash) checkCash.classList.add('hidden');
        if (checkFinancing) checkFinancing.classList.remove('hidden');
        if (noticeBox) noticeBox.classList.remove('hidden');
        showToast("Financiación seleccionada", "Tu compra será canalizada vía WhatsApp.");
      } else {
        if (cashBtn) cashBtn.className = "p-3 rounded-xl border-2 border-primary bg-white text-primary text-xs font-bold transition-all text-left flex flex-col justify-between crimson-border-glow shadow-sm";
        if (financingBtn) financingBtn.className = "p-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-700 text-xs font-semibold transition-all text-left flex flex-col justify-between hover:border-emerald-500";
        if (checkCash) checkCash.classList.remove('hidden');
        if (checkFinancing) checkFinancing.classList.add('hidden');
        if (noticeBox) noticeBox.classList.add('hidden');
      }

      updateActionButtonState();
    }

    function handlePrimaryAction() {
      if (productState.tradeIn && productState.tradeIn.active) {
        sendTradeInWhatsAppRequest();
      } else if (productState.paymentMode === 'financing') {
        sendFinancingWhatsAppRequest();
      } else {
        addToBag();
      }
    }

    function sendTradeInWhatsAppRequest() {
      const activeVariant = deviceVariants[selectedVariantIdx] || { label: 'Estándar', price: currentDevice.price };
      const activeColor = deviceColors[selectedColorIdx] || { name: 'Estándar' };
      const finalPrice = Math.max(0, activeVariant.price - productState.tradeInDiscount);

      let msg = `Hola RedCover Colombia 👋 Deseo coordinar el *PLAN CANJE PRESENCIAL* para la compra de mi nuevo equipo:%0A%0A` +
        `📱 *Equipo a comprar:* ${encodeURIComponent(currentDevice.title)}%0A` +
        `💾 *Capacidad:* ${encodeURIComponent(activeVariant.label)}%0A` +
        `🎨 *Color:* ${encodeURIComponent(activeColor.name)}%0A` +
        `💰 *Precio de lista:* ${encodeURIComponent(formatCOP(activeVariant.price))}%0A` +
        `💳 *Método de pago preferido:* ${encodeURIComponent(productState.paymentMode === 'financing' ? 'Financiación' : 'Pago Contado')}%0A%0A` +
        `🔄 *DATOS DEL EQUIPO QUE ENTREGO EN PARTE DE PAGO:*%0A` +
        `• Modelo a entregar: ${encodeURIComponent(productState.tradeIn.deviceText || 'No seleccionado')}%0A` +
        `• Condición de Batería: ${encodeURIComponent(productState.tradeIn.batteryLabel || 'Normal')}%0A` +
        `• Estado Físico: ${encodeURIComponent(productState.tradeIn.conditionLabel || 'Bueno')}%0A` +
        `• Bono estimado de canje: -${encodeURIComponent(formatCOP(productState.tradeInDiscount))}%0A` +
        `🏷️ *Saldo estimado a pagar:* ${encodeURIComponent(formatCOP(finalPrice))}%0A%0A` +
        `📍 *Entrega Presencial:* Entiendo que la entrega física y peritaje se realiza en sus oficinas en Bogotá (San Andresito de la 38 C.C. Caribe Locales 136 o 197).%0A¿En qué horario puedo acercarme para el peritaje y entrega?`;

      const waPhone = typeof getActiveWhatsappNumber === 'function' ? getActiveWhatsappNumber() : '573118332776';
      window.open(`https://wa.me/${waPhone}?text=${msg}`, '_blank');
    }

    function sendFinancingWhatsAppRequest() {
      const activeVariant = deviceVariants[selectedVariantIdx] || { label: 'Estándar', price: currentDevice.price };
      const activeColor = deviceColors[selectedColorIdx] || { name: 'Estándar' };
      const finalPrice = Math.max(0, activeVariant.price - productState.tradeInDiscount);

      let msg = `Hola RedCover Colombia 👋 Quiero solicitar la *FINANCIACIÓN* para mi nuevo equipo:%0A%0A` +
        `📱 *Equipo:* ${encodeURIComponent(currentDevice.title)}%0A` +
        `💾 *Configuración:* ${encodeURIComponent(activeVariant.label)}%0A` +
        `🎨 *Acabado:* ${encodeURIComponent(activeColor.name)}%0A` +
        `💰 *Valor total:* ${encodeURIComponent(formatCOP(finalPrice))}%0A%0A` +
        `📍 *Modalidad de entrega:* Retiro en San Andresito de la 38 C.C. Caribe Locales 136 o 197, o envío coordinado por WhatsApp.%0A¿Podrían indicarme los requisitos para la aprobación de crédito? Muchas gracias.`;

      const waPhone = typeof getActiveWhatsappNumber === 'function' ? getActiveWhatsappNumber() : '573118332776';
      window.open(`https://wa.me/${waPhone}?text=${msg}`, '_blank');
    }

    function sendCustomWhatsAppQuote() {
      const activeVariant = deviceVariants[selectedVariantIdx] || { label: 'Estándar', price: currentDevice.price };
      const activeColor = deviceColors[selectedColorIdx] || { name: 'Estándar' };
      const finalPrice = Math.max(0, activeVariant.price - productState.tradeInDiscount);
      const msg = `Hola RedCover Colombia 👋 Deseo asesoría personalizada para adquirir el *${encodeURIComponent(currentDevice.title)}* (${encodeURIComponent(activeVariant.label)}, ${encodeURIComponent(activeColor.name)}) con valor de ${encodeURIComponent(formatCOP(finalPrice))}.`;
      const waPhone = typeof getActiveWhatsappNumber === 'function' ? getActiveWhatsappNumber() : '573118332776';
      window.open(`https://wa.me/${waPhone}?text=${msg}`, '_blank');
    }

    function addToBag() {
      const activeVariant = deviceVariants[selectedVariantIdx] || { label: 'Estándar', price: currentDevice.price };
      const activeColor = deviceColors[selectedColorIdx] || { name: 'Estándar' };
      const finalPrice = Math.max(0, activeVariant.price - productState.tradeInDiscount);
      const itemName = `${currentDevice.title} (${activeVariant.label}, ${activeColor.name})`;
      const itemImg = activeColor.img || currentDevice.img;

      productState.bagItems.push({
        name: itemName,
        price: finalPrice,
        qty: 1,
        img: itemImg
      });

      syncCartToStorage();
      updateCartDrawerUI();
      showToast("¡Agregado a tu bolsa!", `${itemName} listo para comprar.`);
      setTimeout(openCartDrawer, 600);
    }

    function addAccessoryToBag(name, price, img) {
      productState.bagItems.push({
        name: name,
        price: price,
        qty: 1,
        img: img || 'assets/img/magsafe.png'
      });
      syncCartToStorage();
      updateCartDrawerUI();
      showToast("Accesorio añadido", `${name} agregado a tu orden.`);
    }

    function updateCartDrawerUI() {
      const container = document.getElementById('cart-items');
      const totalEl = document.getElementById('cart-total');
      const bagBadge = document.getElementById('bag-badge') || document.getElementById('cart-counter');
      if (!container || !totalEl) return;

      let grandTotal = 0;
      let totalCount = 0;
      container.innerHTML = '';

      productState.bagItems.forEach((item, idx) => {
        grandTotal += item.price * item.qty;
        totalCount += item.qty;
        const row = document.createElement('div');
        row.className = 'flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200';
        row.innerHTML = `
          <img src="${item.img}" class="w-12 h-12 object-contain rounded bg-white border border-gray-100 p-1" alt="${item.name}">
          <div class="flex-1 min-w-0">
            <h4 class="text-xs font-bold text-gray-900 truncate">${item.name}</h4>
            <p class="text-xs text-primary font-mono font-bold">${formatCOP(item.price)}</p>
            <div class="flex items-center gap-2 mt-1 text-xs">
              <span class="text-gray-500">Cant: ${item.qty}</span>
            </div>
          </div>
          <button onclick="removeBagItem(${idx})" class="text-gray-400 hover:text-red-500 p-1">
            <span class="material-symbols-outlined text-base">delete</span>
          </button>
        `;
        container.appendChild(row);
      });

      if (bagBadge) bagBadge.innerText = totalCount;
      const cartCounter = document.getElementById('cart-counter'); if (cartCounter) cartCounter.innerText = totalCount;
      totalEl.innerText = formatCOP(grandTotal);
    }

    function removeBagItem(idx) {
      productState.bagItems.splice(idx, 1);
      syncCartToStorage();
      updateCartDrawerUI();
    }

    function toggleDrawerFinancing(checked) {
      const text = document.getElementById('drawer-checkout-text');
      const icon = document.getElementById('drawer-checkout-icon');
      const btn = document.getElementById('drawer-checkout-btn');

      if (checked) {
        if (btn) btn.className = "w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 uppercase tracking-wider transition-all";
        if (text) text.innerText = "Financiar Orden por WhatsApp";
        if (icon) icon.innerText = "chat";
      } else {
        if (btn) btn.className = "w-full py-3.5 rounded-full crimson-btn text-white font-bold text-xs shadow-md flex items-center justify-center gap-2 uppercase tracking-wider";
        if (text) text.innerText = "Iniciar Compra Segura";
        if (icon) icon.innerText = "lock";
      }
    }

    let lastConfirmedOrder = null;

    function handleCheckoutFromDrawer() {
      if (productState.bagItems.length === 0) {
        showToast('Bolsa vacía', 'Añade al menos un producto a tu bolsa.');
        return;
      }
      closeCartDrawer();
      openCheckoutModal();
    }

    function openCheckoutModal() {
      const modal = document.getElementById('checkout-modal');
      const form = document.getElementById('checkout-step-form');
      const success = document.getElementById('checkout-step-success');
      if (!modal) return;

      if (form) form.classList.remove('hidden');
      if (success) success.classList.add('hidden');

      let total = 0;
      let count = 0;
      productState.bagItems.forEach(item => {
        total += item.price * item.qty;
        count += item.qty;
      });

      const summaryItems = document.getElementById('chk-summary-items');
      const summaryTotal = document.getElementById('chk-summary-total');
      if (summaryItems) summaryItems.innerText = `${count} ${count === 1 ? 'artículo' : 'artículos'}`;
      if (summaryTotal) summaryTotal.innerText = formatCOP(total);

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeCheckoutModal() {
      const modal = document.getElementById('checkout-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function confirmCheckoutOrder() {
      const name = (document.getElementById('chk-name').value || '').trim();
      const doc = (document.getElementById('chk-doc').value || '').trim();
      const phone = (document.getElementById('chk-phone').value || '').trim();
      const email = (document.getElementById('chk-email').value || '').trim();
      const delivery = document.getElementById('chk-delivery').value;
      const address = (document.getElementById('chk-address').value || '').trim();

      if (!name || !doc || !phone || !address) {
        showToast('Completa tus datos', 'Por favor ingresa tu nombre, documento, celular y dirección.');
        return;
      }

      let total = 0;
      const itemsText = productState.bagItems.map(i => {
        total += i.price * i.qty;
        return `• ${i.name} (x${i.qty}) - ${formatCOP(i.price * i.qty)}`;
      }).join('%0A');

      const waPhone = typeof getActiveWhatsappNumber === 'function' ? getActiveWhatsappNumber() : '573118332776';
      const msg = `Hola RedCover Colombia 👋 Deseo *PAGAR AHORA* mi pedido:%0A%0A` +
        `👤 *DATOS DEL CLIENTE:*%0A` +
        `• Nombre: ${encodeURIComponent(name)}%0A` +
        `• Cédula/NIT: ${encodeURIComponent(doc)}%0A` +
        `• WhatsApp / Celular: ${encodeURIComponent(phone)}%0A` +
        `• Correo: ${encodeURIComponent(email)}%0A` +
        `• Modalidad de Entrega: ${encodeURIComponent(delivery)}%0A` +
        `• Dirección: ${encodeURIComponent(address)}%0A%0A` +
        `🛍️ *PRODUCTOS:*%0A${itemsText}%0A%0A` +
        `💰 *TOTAL A PAGAR:* ${encodeURIComponent(formatCOP(total))}%0A%0A` +
        `Quedo atento para que un asesor me atienda y realizar el pago.`;

      window.open(`https://wa.me/${waPhone}?text=${msg}`, '_blank');

      closeCheckoutModal();
      showToast('Redirigiendo a WhatsApp...', 'Un asesor te atenderá de inmediato para completar tu pago.');
      productState.bagItems = [];
      syncCartToStorage();
      updateCartDrawerUI();
    }

    function sendOrderReceiptToWhatsApp() {
      if (!lastConfirmedOrder) return;
      const itemsText = lastConfirmedOrder.items.map(i => `• ${i.name} (x${i.qty})`).join('%0A');
      const msg = `Hola RedCover Colombia 👋 Acabo de confirmar mi orden oficial *#${lastConfirmedOrder.orderId}*:%0A%0A` +
        `👤 *Titular:* ${encodeURIComponent(lastConfirmedOrder.name)} (${encodeURIComponent(lastConfirmedOrder.doc)})%0A` +
        `💳 *Pago:* ${encodeURIComponent(lastConfirmedOrder.payMethod)}%0A` +
        `🚚 *Entrega:* ${encodeURIComponent(lastConfirmedOrder.delivery)} (${encodeURIComponent(lastConfirmedOrder.address)})%0A` +
        `🛍️ *Artículos:*%0A${itemsText}%0A` +
        `💰 *Total Pagado:* ${encodeURIComponent(formatCOP(lastConfirmedOrder.total))}%0A%0A` +
        `Quedo atento para coordinar la entrega y factura electrónica.`;
      const waPhone = typeof getActiveWhatsappNumber === 'function' ? getActiveWhatsappNumber() : '573118332776';
      window.open(`https://wa.me/${waPhone}?text=${msg}`, '_blank');
    }

    function scrollToConfig() {
      const target = document.getElementById('configurador');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }

    function openCartDrawer() {
      const backdrop = document.getElementById('cart-backdrop');
      const panel = document.getElementById('cart-panel');
      if (backdrop && panel) {
        backdrop.classList.remove('hidden');
        setTimeout(() => {
          backdrop.classList.remove('opacity-0');
          panel.classList.remove('translate-x-full');
        }, 10);
      }
    }

    function closeCartDrawer() {
      const backdrop = document.getElementById('cart-backdrop');
      const panel = document.getElementById('cart-panel');
      if (backdrop && panel) {
        backdrop.classList.add('opacity-0');
        panel.classList.add('translate-x-full');
        setTimeout(() => {
          backdrop.classList.add('hidden');
        }, 300);
      }
    }

    function showToast(title, desc) {
      const toast = document.getElementById('toast');
      const titleEl = document.getElementById('toast-title');
      const descEl = document.getElementById('toast-desc');
      if (titleEl) titleEl.innerText = title;
      if (descEl) descEl.innerText = desc;
      if (toast) {
        toast.classList.remove('translate-y-24', 'opacity-0');
        toast.classList.add('translate-y-0', 'opacity-100');
        setTimeout(() => {
          toast.classList.remove('translate-y-0', 'opacity-100');
          toast.classList.add('translate-y-24', 'opacity-0');
        }, 3500);
      }
    }

    // ==========================================
    // MODO OSCURO (SINCRONIZADO CON REDCOVER)
    // ==========================================
    function toggleDarkMode() {
      const isDark = document.documentElement.classList.toggle('dark');
      try {
        localStorage.setItem('redcover_dark_mode', isDark ? 'dark' : 'light');
      } catch (e) {}
      updateDarkModeIcon(isDark);
    }

    function updateDarkModeIcon(isDark) {
      const icon = document.getElementById('dark-mode-icon');
      if (icon) {
        icon.innerText = isDark ? 'light_mode' : 'dark_mode';
      }
    }

    (function initDarkMode() {
      try {
        const saved = localStorage.getItem('redcover_dark_mode');
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (saved === 'dark' || (!saved && prefersDark)) {
          document.documentElement.classList.add('dark');
          updateDarkModeIcon(true);
        } else {
          document.documentElement.classList.remove('dark');
          updateDarkModeIcon(false);
        }
      } catch (e) {}
    })();

    
    // ==========================================
    // BUSCADOR EN TIEMPO REAL
    // ==========================================
    const searchBtn = document.getElementById('search-btn');
    const closeSearchBtn = document.getElementById('close-search-btn');
    const searchModal = document.getElementById('search-modal');
    const searchInput = document.getElementById('search-input');
    const searchResultsContainer = document.getElementById('search-results-container');

    function getAllSearchableProducts() {
      return allCatalogDevices.map(d => ({
        title: d.title,
        price: d.price,
        img: d.img,
        category: d.badge,
        id: d.id
      }));
    }

    function renderSearchResults(query = '') {
      if (!searchResultsContainer) return;
      const allItems = getAllSearchableProducts();
      const q = query.trim().toLowerCase();
      const results = q === '' ? allItems.slice(0, 6) : allItems.filter(item =>
        item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
      );

      if (results.length === 0) {
        searchResultsContainer.innerHTML = `
          <div class="text-center py-8 text-gray-400 text-xs">
            No encontramos productos para "${query}". Prueba con 'iPhone', 'Samsung', 'MacBook', 'iPad', 'Watch' o 'AirPods'.
          </div>
        `;
        return;
      }

      searchResultsContainer.innerHTML = results.map(item => `
        <div class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-gray-50 hover:bg-red-50/40 border border-gray-200 transition-all">
          <div class="flex items-center gap-3 min-w-0">
            <img src="${item.img}" class="w-12 h-12 rounded-xl object-cover bg-zinc-900 shrink-0" alt="${item.title}">
            <div class="min-w-0">
              <span class="text-[10px] font-bold text-primary uppercase">${item.category}</span>
              <h4 class="text-xs font-bold text-gray-900 truncate">${item.title}</h4>
              <p class="text-xs font-extrabold text-gray-700">${formatCOP(item.price)}</p>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" onclick="searchModal.classList.add('hidden'); searchModal.classList.remove('flex'); openProductModal('${item.id}')" class="px-3 py-1.5 rounded-full bg-white border border-gray-300 text-[11px] font-bold text-gray-800 hover:border-primary">Ficha</button>
            <button type="button" onclick="searchModal.classList.add('hidden'); searchModal.classList.remove('flex'); switchConfiguredProduct('${item.id}')" class="px-3 py-1.5 rounded-full crimson-btn text-white text-[11px] font-bold">Configurar</button>
          </div>
        </div>
      `).join('');
    }

    function triggerQuickSearch(term) {
      if (searchInput) {
        searchInput.value = term;
        renderSearchResults(term);
      }
    }

    if (searchBtn && searchModal) {
      searchBtn.addEventListener('click', () => {
        searchModal.classList.remove('hidden');
        searchModal.classList.add('flex');
        renderSearchResults(searchInput ? searchInput.value : '');
        setTimeout(() => { if (searchInput) searchInput.focus(); }, 50);
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        renderSearchResults(e.target.value);
      });
    }

    if (closeSearchBtn && searchModal) {
      closeSearchBtn.addEventListener('click', () => {
        searchModal.classList.add('hidden');
        searchModal.classList.remove('flex');
      });
    }

    if (searchModal) {
      searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
          searchModal.classList.add('hidden');
          searchModal.classList.remove('flex');
        }
      });
    }

    // Toggle Menú Móvil
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
      mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }

    // ==========================================
    // MODALES INFORMATIVOS OFICIALES
    // ==========================================
    const officialInfoPages = {
      soporte: {
        badge: 'Soporte Técnico Especializado',
        title: 'Soporte Técnico en Colombia',
        content: `
          <p class="text-xs text-gray-600 leading-relaxed mb-4">En RedCover Colombia contamos con laboratorios certificados por Apple, diagnósticos oficiales AST2 y repuestos 100% genuinos de fábrica.</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-xs">
            <div class="p-3.5 rounded-2xl bg-gray-50 border border-gray-200">
              <strong class="text-gray-900 block mb-1">🔋 Cambio de Batería Original</strong>
              <p class="text-gray-600">Reemplazo en 2 horas manteniendo la certificación de resistencia al agua y el 100% de condición en iOS.</p>
            </div>
            <div class="p-3.5 rounded-2xl bg-gray-50 border border-gray-200">
              <strong class="text-gray-900 block mb-1">📱 Pantallas y Cámaras Genuinas</strong>
              <p class="text-gray-600">Calibración True Tone oficial y piezas originales para iPhone, iPad, Mac y Apple Watch.</p>
            </div>
          </div>
          <a href="https://wa.me/${OFFICIAL_WA_NUMBER}?text=Hola%20RedCover%2C%20necesito%20agendar%20una%20cita%20de%20Soporte%20T%C3%A9cnico%20Apple" target="_blank" class="inline-flex items-center gap-2 px-5 py-3 rounded-full crimson-btn text-white text-xs font-bold">
            <span class="material-symbols-outlined text-sm">calendar_month</span> Agendar Cita Técnica por WhatsApp
          </a>
        `
      },
      garantia: {
        badge: 'Respaldo Oficial 1 Año',
        title: 'Garantía RedCover y AppleCare+',
        content: `
          <p class="text-xs text-gray-600 leading-relaxed mb-4">Todos los equipos vendidos por RedCover Colombia se entregan sellados, con factura electrónica legal DIAN y 1 año de garantía directa con RedCover Colombia.</p>
          <ul class="text-xs text-gray-700 space-y-2 mb-4">
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-emerald-600 text-base">verified</span> Cobertura nacional e internacional Apple por 12 meses.</li>
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-emerald-600 text-base">verified</span> Equipos 100% libres de operador y homologados en Colombia.</li>
            <li class="flex items-center gap-2"><span class="material-symbols-outlined text-emerald-600 text-base">verified</span> Retiro directo en tienda (Locales 136 y 197) o envío coordinado por WhatsApp.</li>
          </ul>
        `
      },
      sistemas: {
        badge: 'Ecosistema de Software 2026',
        title: 'iOS 20, macOS 17, iPadOS 20, watchOS 13 & Apple Intelligence 3.0',
        content: `
          <p class="text-xs text-gray-600 leading-relaxed mb-4">La línea 2026 de hardware Apple (Chips A20 Pro, M5 y S12) está diseñada desde el silicio de 2 nanómetros para potenciar Apple Intelligence 3.0, brindando agentes autónomos en el dispositivo, edición generativa de video 8K y privacidad cuántica total.</p>
          <div class="p-4 rounded-2xl bg-red-50 border border-red-100 text-xs text-gray-800">
            <strong>Configuración Gratuita en Tienda:</strong> Al comprar tu equipo en RedCover, nuestros especialistas transfieren todos tus datos de tu dispositivo anterior y configuran tu iCloud+ sin costo adicional.
          </div>
        `
      },
      terminos: {
        badge: 'Información Legal Colombia',
        title: 'Términos, Condiciones y Políticas RedCover',
        content: `
          <div class="space-y-3 text-xs text-gray-600 max-h-64 overflow-y-auto pr-2">
            <p><strong>1. Facturación Electrónica DIAN:</strong> Todos los precios publicados están en Pesos Colombianos (COP) e incluyen el IVA legal vigente (19% cuando aplique según estatuto tributario).</p>
            <p><strong>2. Financiación Bancaria:</strong> Opciones de pago a cuotas con tarjetas seleccionadas de Bancolombia, Davivienda, Nu Colombia y Banco de Bogotá previa aprobación de la entidad financiera a través de nuestro canal asistido por WhatsApp.</p>
            <p><strong>3. Plan Canje RedCover:</strong> El valor cotizado en la web corresponde a una estimación según el estado reportado de batería y estética. Al entregar el equipo se realiza una revisión técnica de 10 minutos para validar que no tenga bloqueos de iCloud ni reportes.</p>
            <p><strong>4. Derecho de Retracto:</strong> Cumplimos íntegramente con el Estatuto del Consumidor (Ley 1480 de 2011) de la Superintendencia de Industria y Comercio (SIC).</p>
          </div>
        `
      }
    };

    function openInfoModal(key) {
      closeMegaMenu();
      const info = officialInfoPages[key] || officialInfoPages.garantia;
      const modal = document.getElementById('info-modal');
      const body = document.getElementById('info-modal-body');
      if (!modal || !body) return;

      body.innerHTML = `
        <span class="px-3 py-1 rounded-full bg-red-50 text-primary border border-red-200 text-[11px] font-bold uppercase">${info.badge}</span>
        <h3 class="text-2xl font-extrabold text-gray-900 mt-3 mb-4">${info.title}</h3>
        ${info.content}
      `;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeInfoModal() {
      const modal = document.getElementById('info-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    // Modal de Detalle Rápido (Product Modal)
    function openProductModal(productId) {
      closeMegaMenu();
      const dev = allCatalogDevices.find(d => d.id === productId);
      if (!dev) {
        switchConfiguredProduct(productId);
        return;
      }

      const modal = document.getElementById('product-detail-modal');
      const body = document.getElementById('product-modal-body');
      if (!modal || !body) {
        switchConfiguredProduct(productId);
        return;
      }

      body.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div class="md:col-span-5 rounded-2xl overflow-hidden bg-zinc-950 h-64 sm:h-72 flex items-center justify-center relative">
            <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase">${dev.badge}</span>
            <img src="${dev.img}" alt="${dev.title}" class="w-full h-full object-cover">
          </div>
          <div class="md:col-span-7 space-y-4 text-left">
            <div>
              <span class="text-[11px] font-mono text-emerald-600 font-bold">● En Stock Oficial Colombia • Retiro o Envío WhatsApp</span>
              <h3 class="text-2xl font-extrabold text-gray-900 mt-1">${dev.title}</h3>
              <p class="text-xs text-gray-600 mt-1 leading-relaxed">${dev.shortDesc}</p>
            </div>

            <div class="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 space-y-1.5">
              <span class="text-[11px] font-bold uppercase tracking-wider text-gray-700 block">Especificaciones Destacadas:</span>
              <ul class="text-xs text-gray-600 space-y-1">
                ${dev.specs.map(s => `<li class="flex items-center gap-1.5"><span class="material-symbols-outlined text-primary text-sm">check_circle</span> ${s}</li>`).join('')}
              </ul>
            </div>

            <div class="pt-2 border-t border-gray-100 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <span class="text-xs text-gray-500 block">Precio Oficial Contado:</span>
                <span class="text-2xl font-extrabold text-gray-900">${formatCOP(dev.price)}</span>
              </div>
              <div class="text-right">
                <span class="text-xs text-emerald-700 font-bold block">Financiación Bancaria:</span>
                <span class="text-xs text-gray-600">Hasta 24 cuotas con aliados</span>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              <button type="button" onclick="closeProductModal(); switchConfiguredProduct('${dev.id}')" class="py-3 px-4 rounded-full crimson-btn text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md">
                <span class="material-symbols-outlined text-base">tune</span>
                Configurar Este Dispositivo
              </button>
              <button type="button" onclick="directFinanceWhatsApp('${dev.title.replace(/'/g, "\\'")}', ${dev.price})" class="py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md">
                <span class="material-symbols-outlined text-base">chat</span>
                Financiar por WhatsApp
              </button>
            </div>
          </div>
        </div>
      `;

      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeProductModal() {
      const modal = document.getElementById('product-detail-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function directFinanceWhatsApp(productTitle, price) {
      let msg = `Hola RedCover Colombia 👋 Quiero solicitar *FINANCIACIÓN BANCARIA* para:%0A%0A` +
        `📱 *Producto:* ${encodeURIComponent(productTitle)}%0A` +
        `💰 *Precio de lista:* ${encodeURIComponent(formatCOP(price))}%0A`;

      if (productState.tradeIn.active && productState.tradeInDiscount > 0) {
        msg += `🔄 *Bono Plan Canje aplicado:* -${encodeURIComponent(formatCOP(productState.tradeInDiscount))}%0A`;
      }

      msg += `%0A¿Me indican los pasos y requisitos para el estudio de crédito?`;
      window.open(`https://wa.me/${getActiveWhatsappNumber()}?text=${msg}`, '_blank');
    }

    function filterAndScroll(category) {
      closeMegaMenu();
      window.location.href = `catalogo.html?cat=${encodeURIComponent(category || 'all')}`;
    }

    const megaMenuData = {
      iphone: {
        categoryTitle: "Explorar iPhone",
        isFourColumns: true,
        primaryLinks: [
          { name: "Ver todos los iPhone", action: "filterAndScroll('iphone')", bold: true },
          { name: "iPhone 18 Pro & 18 Pro Max", action: "goToProduct('iphone-18-pro-max')" },
          { name: "iPhone Duo Plegable", action: "goToProduct('iphone-duo-fold')" },
          { name: "iPhone 17 Pro & 17 Pro Max", action: "goToProduct('iphone-17-pro')" },
          { name: "iPhone Air", action: "goToProduct('iphone-air')" },
          { name: "iPhone 16 Pro Max", action: "goToProduct('iphone-16-pro-max')" }
        ],
        nuevosTitle: "Nuevos",
        nuevosLinks: [
          { name: "iPhone 18 Pro y 18 Pro Max", action: "goToProduct('iphone-18-pro-max')" },
          { name: "iPhone 17", action: "goToProduct('iphone-17')" },
          { name: "iPhone 16 Pro y Pro Max", action: "goToProduct('iphone-16-pro')" },
          { name: "iPhone 16", action: "goToProduct('iphone-16')" },
          { name: "iPhone 15", action: "goToProduct('iphone-15')" }
        ],
        exhibicionTitle: "De Exhibición",
        exhibicionLinks: [
          { name: "iPhone 17 Pro Max", action: "goToProduct('iphone-17-pro-max')" },
          { name: "iPhone 17 Pro", action: "goToProduct('iphone-17-pro')" },
          { name: "iPhone 16 Pro Max", action: "goToProduct('iphone-16-pro-max')" },
          { name: "iPhone 16 Pro", action: "goToProduct('iphone-16-pro')" },
          { name: "iPhone 16 y 16 Plus", action: "goToProduct('iphone-16')" },
          { name: "iPhone 15 Pro Max", action: "goToProduct('iphone-15-pro-max')" },
          { name: "iPhone 15 Pro", action: "goToProduct('iphone-15-pro')" },
          { name: "iPhone 15 y 15 Plus", action: "goToProduct('iphone-15')" },
          { name: "iPhone 14 Pro Max y 14 Pro", action: "goToProduct('iphone-14-pro-max')" },
          { name: "iPhone 14 y 14 Plus", action: "goToProduct('iphone-14')" },
          { name: "iPhone 13 Pro Max y 13 Pro", action: "goToProduct('iphone-13-pro-max')" },
          { name: "iPhone 13 y 13 mini", action: "goToProduct('iphone-13')" },
          { name: "iPhone 12 Pro Max y 12", action: "goToProduct('iphone-12')" },
          { name: "iPhone 11 Pro Max y 11", action: "goToProduct('iphone-11')" }
        ],
        secondaryTitle: "Comprar & Servicios",
        secondaryLinks: [
          { name: "Plan Canje", href: "plan-canje.html" },
          { name: "Financiación WhatsApp", action: "directFinanceWhatsApp('iPhone 18 Pro / Nuevos', 5999000)" },
          { name: "Accesorios MagSafe", action: "goToAccessorySection('all')" },
          { name: "Garantía Oficial 1 Año", action: "openInfoModal('garantia')" },
          { name: "Comparar Modelos", href: "configuracion.html#comparativa" }
        ]
      },
      airpods: {
        categoryTitle: "Explorar AirPods",
        primaryLinks: [
          { name: "Ver todos los AirPods", action: "filterAndScroll('airpods')", bold: true },
          { name: "AirPods 5 (Serie 5 • 2026)", action: "goToProduct('airpods-5')" },
          { name: "AirPods Pro 3", action: "goToProduct('airpods-pro-3')" },
          { name: "AirPods 4 ANC", action: "goToProduct('airpods-4-anc')" },
          { name: "AirPods 4", action: "goToProduct('airpods-4')" }
        ],
        secondaryTitle: "Comprar AirPods",
        secondaryLinks: [
          { name: "Comprar AirPods 5", action: "goToProduct('airpods-5')" },
          { name: "Reservar AirPods Pro 3", action: "goToProduct('airpods-pro-3')" },
          { name: "Ver Catálogo de AirPods", action: "filterAndScroll('airpods')" },
          { name: "Financiar AirPods", action: "directFinanceWhatsApp('AirPods 5 / AirPods Pro 3', 729000)" }
        ],
        tertiaryTitle: "Más para AirPods",
        tertiaryLinks: [
          { name: "Audio Espacial", action: "openInfoModal('sistemas')" },
          { name: "Soporte AirPods", action: "openInfoModal('soporte')" },
          { name: "Garantía Oficial 1 Año", action: "openInfoModal('garantia')" }
        ]
      },
      samsung: {
        categoryTitle: "Explorar Samsung Galaxy",
        primaryLinks: [
          { name: "Ver Samsung Galaxy S26 y S25 Ultra", action: "filterAndScroll('samsung')", bold: true },
          { name: "Galaxy S26 Ultra", action: "goToProduct('samsung-s26-ultra')" },
          { name: "Galaxy S25 Ultra", action: "goToProduct('samsung-s25-ultra')" }
        ],
        secondaryTitle: "Comprar Samsung",
        secondaryLinks: [
          { name: "Comprar Galaxy S26 Ultra", action: "goToProduct('samsung-s26-ultra')" },
          { name: "Comprar Galaxy S25 Ultra", action: "goToProduct('samsung-s25-ultra')" },
          { name: "Plan Canje Samsung", href: "plan-canje.html" },
          { name: "Financiación WhatsApp", action: "directFinanceWhatsApp('Samsung Galaxy S26 Ultra / S25 Ultra', 5599000)" }
        ],
        tertiaryTitle: "Respaldo Samsung",
        tertiaryLinks: [
          { name: "Garantía Oficial 1 Año", action: "openInfoModal('garantia')" },
          { name: "Galaxy AI", action: "openInfoModal('sistemas')" },
          { name: "Servicio Técnico", action: "openInfoModal('soporte')" }
        ]
      },
      gafas: {
        categoryTitle: "Explorar Gafas Meta AI",
        primaryLinks: [
          { name: "Ver todas las Gafas Meta", action: "filterAndScroll('gafas')", bold: true },
          { name: "Ray-Ban Meta Wayfarer (Gen 3)", action: "goToProduct('rayban-meta-wayfarer-gen3')" },
          { name: "Ray-Ban Meta Aviator (Gen 3)", action: "goToProduct('rayban-meta-aviator-gen3')" },
          { name: "Ray-Ban Meta Wayfarer (Gen 2)", action: "goToProduct('rayban-meta-wayfarer-gen2')" },
          { name: "Ray-Ban Meta Headliner (Gen 2)", action: "goToProduct('rayban-meta-headliner-gen2')" },
          { name: "Ray-Ban Meta Skyler (Gen 2)", action: "goToProduct('rayban-meta-skyler-gen2')" },
          { name: "Oakley Meta HSTN (Deportivas)", action: "goToProduct('oakley-meta-hstn')" },
          { name: "Meta Starfire Kylie Edition", action: "goToProduct('meta-starfire-kylie')" }
        ],
        secondaryTitle: "Comprar Gafas",
        secondaryLinks: [
          { name: "Comprar Oakley Meta HSTN", action: "goToProduct('oakley-meta-hstn')" },
          { name: "Comprar Meta Starfire Kylie", action: "goToProduct('meta-starfire-kylie')" },
          { name: "Comprar Ray-Ban Meta Wayfarer", action: "goToProduct('rayban-meta-wayfarer')" },
          { name: "Financiación WhatsApp", action: "directFinanceWhatsApp('Gafas Meta AI', 1699000)" }
        ],
        tertiaryTitle: "Tecnología Meta AI",
        tertiaryLinks: [
          { name: "Cámara POV 12 MP + Meta AI", action: "openInfoModal('sistemas')" },
          { name: "Garantía RedCover 1 Año", action: "openInfoModal('garantia')" }
        ]
      },
      watch: {
        categoryTitle: "Explorar Apple Watch",
        primaryLinks: [
          { name: "Ver todos los Apple Watch", action: "filterAndScroll('watch')", bold: true },
          { name: "Apple Watch Ultra 4", action: "goToProduct('watch-ultra-4')" },
          { name: "Apple Watch Ultra 3", action: "goToProduct('watch-ultra-3')" },
          { name: "Apple Watch Series 12", action: "goToProduct('watch-series-12')" },
          { name: "Apple Watch Series 11", action: "goToProduct('watch-series-11')" },
          { name: "Apple Watch SE 3", action: "goToProduct('watch-se-3')" }
        ],
        secondaryTitle: "Comprar Watch",
        secondaryLinks: [
          { name: "Ver Catálogo Apple Watch", action: "filterAndScroll('watch')" },
          { name: "Correas y Cargadores", action: "goToAccessorySection('all')" },
          { name: "Plan Canje Watch", href: "plan-canje.html" },
          { name: "Financiar Watch", action: "directFinanceWhatsApp('Apple Watch Ultra 3 / Series 12', 2499000)" }
        ],
        tertiaryTitle: "Más para Watch",
        tertiaryLinks: [
          { name: "Soporte Apple Watch", action: "openInfoModal('soporte')" },
          { name: "watchOS", action: "openInfoModal('sistemas')" },
          { name: "Garantía Oficial 1 Año", action: "openInfoModal('garantia')" }
        ]
      },
      mac: {
        categoryTitle: "Explorar Mac",
        primaryLinks: [
          { name: "Ver todos los Mac", action: "filterAndScroll('mac')", bold: true },
          { name: 'MacBook Pro 14" y 16"', action: "goToProduct('macbook-pro-m5')" },
          { name: 'MacBook Air 13" y 15"', action: "goToProduct('macbook-air-m5')" },
          { name: 'iMac 24"', action: "goToProduct('imac-24-m4')" },
          { name: "Mac Studio", action: "goToProduct('mac-studio-m4')" },
          { name: "Mac mini", action: "goToProduct('mac-mini-m4')" }
        ],
        secondaryTitle: "Comprar Mac",
        secondaryLinks: [
          { name: "Ver Catálogo de Mac", action: "filterAndScroll('mac')" },
          { name: "Accesorios para Mac", action: "goToAccessorySection('all')" },
          { name: "Plan Canje MacBook", href: "plan-canje.html" },
          { name: "Financiar MacBook", action: "directFinanceWhatsApp('MacBook Pro / Air', 5899000)" }
        ],
        tertiaryTitle: "Más para Mac",
        tertiaryLinks: [
          { name: "Soporte Técnico Mac", action: "openInfoModal('soporte')" },
          { name: "macOS", action: "openInfoModal('sistemas')" },
          { name: "AppleCare+ y Garantía", action: "openInfoModal('garantia')" }
        ]
      },
      ipad: {
        categoryTitle: "Explorar iPad",
        primaryLinks: [
          { name: "Ver todos los iPad", action: "filterAndScroll('ipad')", bold: true },
          { name: 'iPad Pro 11" y 13"', action: "goToProduct('ipad-pro-m5')" },
          { name: 'iPad Air 11" y 13"', action: "goToProduct('ipad-air-m4')" },
          { name: "iPad 11.ª Gen", action: "goToProduct('ipad-11-gen')" }
        ],
        secondaryTitle: "Comprar iPad",
        secondaryLinks: [
          { name: "Ver Catálogo de iPad", action: "filterAndScroll('ipad')" },
          { name: "Apple Pencil y Teclados", action: "goToAccessorySection('pencil', 'Pencil')" },
          { name: "Plan Canje iPad", href: "plan-canje.html" },
          { name: "Financiar iPad", action: "directFinanceWhatsApp('iPad Pro / iPad Air', 3599000)" }
        ],
        tertiaryTitle: "Más para iPad",
        tertiaryLinks: [
          { name: "Soporte iPad", action: "openInfoModal('soporte')" },
          { name: "iPadOS", action: "openInfoModal('sistemas')" },
          { name: "Garantía Oficial 1 Año", action: "openInfoModal('garantia')" }
        ]
      },
      accesorios: {
        categoryTitle: "Explorar Accesorios",
        primaryLinks: [
          { name: "Ver todos los Accesorios", action: "goToAccessorySection('all')", bold: true },
          { name: "Cubo de 20W y 40W", action: "goToAccessorySection('carga', 'Cubo')" },
          { name: "Apple Pencil USB-C y Pencil Pro", action: "goToAccessorySection('pencil', 'Pencil')" },
          { name: "Cable USB-C y Lightning", action: "goToAccessorySection('cables', 'Cable')" },
          { name: "AirTag", action: "goToAccessorySection('airtag', 'AirTag')" }
        ],
        secondaryTitle: "Categorías",
        secondaryLinks: [
          { name: "Cubos de Carga", action: "goToAccessorySection('carga', 'Cubo')" },
          { name: "Apple Pencil", action: "goToAccessorySection('pencil', 'Pencil')" },
          { name: "Cables", action: "goToAccessorySection('cables', 'Cable')" },
          { name: "AirTag", action: "goToAccessorySection('airtag', 'AirTag')" }
        ],
        tertiaryTitle: "Respaldo",
        tertiaryLinks: [
          { name: "100% Originales Sellados Apple", action: "openInfoModal('garantia')" },
          { name: "Garantía Oficial 1 Año", action: "openInfoModal('garantia')" }
        ]
      },
      canje: {
        categoryTitle: "Plan Canje RedCover",
        primaryLinks: [
          { name: "Cotizar mi Equipo", href: "plan-canje.html", bold: true },
          { name: "Canjear iPhone", href: "plan-canje.html" },
          { name: "Canjear MacBook", href: "plan-canje.html" },
          { name: "Canjear iPad", href: "plan-canje.html" }
        ],
        secondaryTitle: "¿Cómo Funciona?",
        secondaryLinks: [
          { name: "1. Cotiza tu equipo", href: "plan-canje.html" },
          { name: "2. Recibe tu bono", href: "plan-canje.html" },
          { name: "3. Asesoría por WhatsApp", action: "sendCanjeToWhatsApp()" }
        ],
        tertiaryTitle: "Ventajas",
        tertiaryLinks: [
          { name: "Términos del Plan Canje", action: "openInfoModal('terminos')" },
          { name: "Borrado Seguro de Datos", action: "openInfoModal('garantia')" }
        ]
      },
      tiendas: {
        categoryTitle: "Tiendas RedCover",
        primaryLinks: [
          { name: "Ver Sedes en Bogotá", href: "index.html#tiendas", bold: true },
          { name: "C.C. Caribe • Local 136", href: "index.html#tiendas" },
          { name: "C.C. Caribe • Local 197", href: "index.html#tiendas" }
        ],
        secondaryTitle: "Servicios",
        secondaryLinks: [
          { name: "Servicio Técnico Apple", action: "openInfoModal('soporte')" },
          { name: "Asesor en WhatsApp", href: `https://wa.me/${OFFICIAL_WA_NUMBER}?text=Bienvenido%20a%20REDCOVER` }
        ],
        tertiaryTitle: "Horarios",
        tertiaryLinks: [
          { name: "San Andresito de la 38", href: "index.html#tiendas" },
          { name: "Lun a Sáb: 9:30am - 7:30pm", href: "index.html#tiendas" }
        ]
      }
    };

    const megaMenu = document.getElementById('mega-menu');
    const megaMenuContent = document.getElementById('mega-menu-content');
    const navButtons = document.querySelectorAll('.nav-item-btn');
    let activeMenuKey = null;
    let menuCloseTimeout = null;

    function renderMegaLink(link, cls) {
      if (link.action) {
        return `<button type="button" onclick="${link.action}" class="block text-left w-full ${cls} transition-colors">${link.name}</button>`;
      }
      const target = link.href && link.href.startsWith('http') ? 'target="_blank"' : '';
      return `<a href="${link.href}" ${target} onclick="closeMegaMenu()" class="block ${cls} transition-colors">${link.name}</a>`;
    }

    function renderMenuContent(key) {
      const data = megaMenuData[key];
      if (!data) return;

      if (key === 'iphone' && data.isFourColumns) {
        megaMenuContent.innerHTML = `
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6 text-left animate-fadeIn">
            <!-- Columna 1: Línea Principal -->
            <div class="space-y-3">
              <span class="text-xs font-semibold text-zinc-400 tracking-wider uppercase block mb-3">${data.categoryTitle}</span>
              <div class="space-y-2">
                ${data.primaryLinks.map(link => renderMegaLink(link, link.bold ? 'text-xl font-bold text-white hover:text-primary' : 'text-sm font-semibold text-zinc-200 hover:text-white')).join('')}
              </div>
            </div>

            <!-- Columna 2: Nuevos 2026 -->
            <div class="space-y-3 pl-0 md:pl-4 border-l-0 md:border-l border-zinc-800">
              <span class="text-xs font-semibold text-emerald-400 tracking-wider uppercase block mb-3 flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                ${data.nuevosTitle}
              </span>
              <div class="space-y-2">
                ${data.nuevosLinks.map(link => renderMegaLink(link, 'text-sm font-medium text-zinc-300 hover:text-emerald-400 py-0.5')).join('')}
              </div>
            </div>

            <!-- Columna 3: Exhibición (Grado A+ Garantizados) -->
            <div class="space-y-3 pl-0 md:pl-4 border-l-0 md:border-l border-zinc-800">
              <span class="text-xs font-semibold text-amber-400 tracking-wider uppercase block mb-3 flex items-center gap-1.5">
                <span class="material-symbols-outlined text-xs">verified</span>
                ${data.exhibicionTitle}
              </span>
              <div class="space-y-1.5 max-h-[290px] overflow-y-auto pr-1">
                ${data.exhibicionLinks.map(link => renderMegaLink(link, 'text-xs font-medium text-zinc-300 hover:text-amber-400 py-0.5')).join('')}
              </div>
            </div>

            <!-- Columna 4: Comprar y Servicios -->
            <div class="space-y-3 pl-0 md:pl-4 border-l-0 md:border-l border-zinc-800">
              <span class="text-xs font-semibold text-zinc-400 tracking-wider uppercase block mb-3">${data.secondaryTitle}</span>
              <div class="space-y-2">
                ${data.secondaryLinks.map(link => renderMegaLink(link, 'text-xs font-medium text-zinc-300 hover:text-primary py-0.5')).join('')}
              </div>
              <div class="pt-4 mt-4 border-t border-zinc-800/80">
                <span class="inline-flex items-center gap-1.5 text-xs text-primary font-semibold">
                  <span class="material-symbols-outlined text-sm">verified</span> +10.000 Clientes Satisfechos
                </span>
              </div>
            </div>
          </div>
        `;
        return;
      }

      megaMenuContent.innerHTML = `
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8 text-left animate-fadeIn">
          <div class="md:col-span-5 space-y-3">
            <span class="text-xs font-semibold text-zinc-400 tracking-wider uppercase block mb-3">${data.categoryTitle}</span>
            <div class="space-y-2.5">
              ${data.primaryLinks.map(link => renderMegaLink(link, link.bold ? 'text-2xl lg:text-3xl font-bold text-white hover:text-primary' : 'text-lg lg:text-xl font-semibold text-zinc-200 hover:text-white')).join('')}
            </div>
          </div>

          <div class="md:col-span-4 space-y-2 pl-0 md:pl-4 border-l-0 md:border-l border-zinc-800">
            <span class="text-xs font-semibold text-zinc-400 tracking-wider uppercase block mb-3">${data.secondaryTitle}</span>
            <div class="space-y-2">
              ${data.secondaryLinks.map(link => renderMegaLink(link, 'text-sm font-medium text-zinc-300 hover:text-primary py-0.5')).join('')}
            </div>
          </div>

          <div class="md:col-span-3 space-y-2 pl-0 md:pl-4 border-l-0 md:border-l border-zinc-800">
            <span class="text-xs font-semibold text-zinc-400 tracking-wider uppercase block mb-3">${data.tertiaryTitle}</span>
            <div class="space-y-2">
              ${data.tertiaryLinks.map(link => renderMegaLink(link, 'text-xs font-medium text-zinc-400 hover:text-white py-0.5')).join('')}
            </div>
            <div class="pt-4 mt-4 border-t border-zinc-800/80">
              <span class="inline-flex items-center gap-1.5 text-xs text-primary font-semibold">
                <span class="material-symbols-outlined text-sm">verified</span> +10.000 Clientes Satisfechos
              </span>
            </div>
          </div>
        </div>
      `;
    }

    function openMegaMenu(key) {
      clearTimeout(menuCloseTimeout);
      activeMenuKey = key;
      renderMenuContent(key);

      navButtons.forEach(btn => {
        if (btn.getAttribute('data-menu') === key) {
          btn.classList.add('text-primary');
          btn.classList.remove('text-gray-700', 'text-gray-600');
        } else {
          btn.classList.remove('text-primary');
          btn.classList.add('text-gray-600');
        }
      });

      megaMenu.classList.remove('opacity-0', '-translate-y-4', 'pointer-events-none');
      megaMenu.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
    }

    function closeMegaMenu() {
      megaMenu.classList.add('opacity-0', '-translate-y-4', 'pointer-events-none');
      megaMenu.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
      navButtons.forEach(btn => {
        btn.classList.remove('text-primary');
        btn.classList.add('text-gray-700');
      });
      activeMenuKey = null;
    }

    navButtons.forEach(btn => {
      const menuKey = btn.getAttribute('data-menu');
      btn.addEventListener('mouseenter', () => openMegaMenu(menuKey));
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (activeMenuKey === menuKey) navigateTopMenuCategory(menuKey);
        else openMegaMenu(menuKey);
      });
    });

    megaMenu.addEventListener('mouseenter', () => clearTimeout(menuCloseTimeout));
    megaMenu.addEventListener('mouseleave', () => menuCloseTimeout = setTimeout(closeMegaMenu, 250));
    document.getElementById('nav-container').addEventListener('mouseleave', () => menuCloseTimeout = setTimeout(closeMegaMenu, 300));
    document.addEventListener('click', (e) => {
      if (!megaMenu.contains(e.target) && !document.getElementById('nav-container').contains(e.target)) {
        closeMegaMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMegaMenu();
        closeProductModal();
        closeCheckoutModal();
        closeInfoModal();
        closeAdminPanel();
      }
    });

    // ============================================================================
    // SISTEMA CMS DE ADMINISTRADOR EN TIEMPO REAL (PRODUCTOS, OFERTAS, IMÁGENES, VIDEOS, CATEGORÍAS)
    // ============================================================================
    const CMS_STORAGE_KEY = 'redcover_cms_state_v9';
    let adminAuthenticated = false;
    let pendingAdminTabAfterAuth = null;

    // ==========================================
    // MODO OSCURO Y TESTIMONIOS INTERACTIVOS (+10.000 CLIENTES)
    // ==========================================
    const DARK_MODE_STORAGE_KEY = 'redcover_dark_mode';

    function initDarkMode() {
      const saved = localStorage.getItem(DARK_MODE_STORAGE_KEY);
      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
        updateDarkModeIcons(true);
      } else {
        document.documentElement.classList.remove('dark');
        updateDarkModeIcons(false);
      }
    }

    function toggleDarkMode() {
      const isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem(DARK_MODE_STORAGE_KEY, isDark ? 'dark' : 'light');
      updateDarkModeIcons(isDark);
      showToast(isDark ? '🌙 Modo Oscuro activado' : '☀️ Modo Claro activado');
    }

    function updateDarkModeIcons(isDark) {
      const icon = document.getElementById('dark-mode-icon');
      if (icon) icon.innerText = isDark ? 'light_mode' : 'dark_mode';
    }

    initDarkMode();

    const clientStoriesData = [
      {
        name: 'Valentina Gómez • Bogotá D.C.',
        model: 'Estrenó iPhone 18 Pro Max',
        quote: '"Entregué mi iPhone 15 Pro en Plan Canje en el Local 136 del C.C. Caribe y salí en 15 minutos con mi iPhone 18 Pro Max nuevo y sellado. ¡Atención 10/10!"',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop'
      },
      {
        name: 'Andrés Felipe Pardo • Bogotá D.C.',
        model: 'Estrenó Samsung Galaxy S26 Ultra',
        quote: '"Compré mi Galaxy S26 Ultra en San Andresito de la 38 (Local 197 C.C. Caribe). Me dieron factura oficial, garantía de 1 año y el mejor precio de Bogotá."',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop'
      },
      {
        name: 'Camila Restrepo • Medellín',
        model: 'Estrenó MacBook Pro M5 & AirPods Pro 3',
        quote: '"Pedí mi MacBook Pro M5 y los nuevos AirPods Pro 3 por WhatsApp con envío coordinado. Llegó al día siguiente totalmente sellado y original."',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop'
      },
      {
        name: 'Sebastián Morales • Bogotá D.C.',
        model: 'Estrenó iPhone Duo Plegable 2026',
        quote: '"Visité el Centro Comercial Caribe Local 136 y pude probar toda la gama Apple 2026. Me recibieron mi iPad y mi iPhone anterior en parte de pago."',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop'
      }
    ];
    let currentClientStoryIdx = 0;

    function renderClientStory() {
      const st = clientStoriesData[currentClientStoryIdx];
      if (!st) return;
      const av = document.getElementById('client-story-avatar');
      const nm = document.getElementById('client-story-name');
      const md = document.getElementById('client-story-model');
      const qt = document.getElementById('client-story-quote');
      if (av) av.src = st.avatar;
      if (nm) nm.innerText = st.name;
      if (md) md.innerText = st.model;
      if (qt) qt.innerText = st.quote;
    }

    function prevClientStory() {
      currentClientStoryIdx = (currentClientStoryIdx - 1 + clientStoriesData.length) % clientStoriesData.length;
      renderClientStory();
    }

    function nextClientStory() {
      currentClientStoryIdx = (currentClientStoryIdx + 1) % clientStoriesData.length;
      renderClientStory();
    }

    const factoryCatalogDevices = JSON.parse(JSON.stringify(allCatalogDevices));

    const defaultCMSData = {
      whatsappNumber: OFFICIAL_WA_NUMBER,
      iphone16proConfig: {
        title: "iPhone 16 Pro y iPhone 16 Pro Max",
        subtitle: "Configura tu nuevo dispositivo original Apple o Samsung en RedCover Colombia con garantía de 1 año y factura legal.",
        stickyBadge: "Garantía RedCover",
        heroStockPill: "En Stock Colombia",
        heroBadgeText: "Apple Intelligence Ready",
        guaranteeText: "RedCover Colombia • Equipos Originales y Factura legal DIAN",
        stockLocation: "San Andresito de la 38 C.C. Caribe (Locales 136 y 197)",
        installmentText: "Garantía RedCover • Factura Legal",
        tradeInTitle: "Plan Canje RedCover: Recibe hasta $3.200.000",
        baseDeviceId: "iphone-16-pro"
      },
      topbarText: '🇨🇴 Lanzamiento 2026: iPhone 18 Pro, AirPods Pro 3 & Samsung Galaxy S26 Ultra • Retiro en tienda (Locales 136 y 197) + envío coordinado por WhatsApp',
      hero: {
        authBadge: 'RedCover Colombia • Equipos Originales',
        clientsBadge: '+10.000 Clientes Satisfechos',
        ratingBadge: '4.9/5 Estrellas',
        titleMain: 'iPhone 18 Pro',
        titleGradient: 'Titanio Grado Aeroespacial. Chip A20 Pro.',
        description: 'El salto más grande en la historia del iPhone junto al revolucionario iPhone Duo plegable. Nuevo Chip A20 Pro de 2nm, triple cámara de 48 MP con Teleobjetivo Periscopio 10x, Face ID bajo pantalla y Apple Intelligence 3.0. Pídelo hoy por WhatsApp.',
        cta1Text: 'Reservar / Comprar iPhone 18 Pro',
        cta2Text: 'Cotizar mi Equipo en Plan Canje'
      },
      heroSlides: [
        {
          id: 'slide-1',
          mediaType: 'image',
          mediaUrl: IMG_IPHONE_PRO,
          badge: 'Banner 1 • Buque Insignia Apple 2026',
          title: 'iPhone 18 Pro Max & iPhone Duo • Desde $5.999.000 COP',
          subtitle: 'Chip A20 Pro 2nm • Factura legal DIAN y 1 año de garantía directa con RedCover',
          btn1Text: 'Configurar iPhone 18 Pro',
          productIdTarget: 'iphone-18-pro-max',
          btn2Text: 'Explorar 34 iPhones',
          categoryTarget: 'iphone'
        },
        {
          id: 'slide-2',
          mediaType: 'image',
          mediaUrl: IMG_IPHONE_16,
          badge: 'Banner 2 • Nuevo Flagship Android 2026',
          title: 'Samsung Galaxy S26 Ultra 5G & Z Fold 7 • Desde $4.299.000 COP',
          subtitle: 'Snapdragon 8 Elite Gen 2 • Cámara Cuádruple 200 MP + S-Pen Integrado + Galaxy AI 3.0',
          btn1Text: 'Ver Galaxy S26 Ultra',
          productIdTarget: 'samsung-s26-ultra',
          btn2Text: 'Ver 17 Modelos Samsung',
          categoryTarget: 'samsung'
        },
        {
          id: 'slide-3',
          mediaType: 'image',
          mediaUrl: IMG_MACBOOK,
          badge: 'Banner 3 • Estaciones de Trabajo 2nm',
          title: 'MacBook Pro M5 Max & iPad Pro M5 OLED • Desde $4.199.000 COP',
          subtitle: 'Puertos Thunderbolt 5 de 120 Gb/s, pantalla Tandem OLED y hasta 24 horas de autonomía',
          btn1Text: 'Ver MacBook Pro M5',
          productIdTarget: 'macbook-pro-m5',
          btn2Text: 'Explorar Línea Mac',
          categoryTarget: 'mac'
        },
        {
          id: 'slide-4',
          mediaType: 'image',
          mediaUrl: IMG_WATCH,
          badge: 'Banner 4 • Ecosistema Salud & Audio 2026',
          title: 'AirPods Pro 3 (Chip H3) & Watch Ultra 3 Satelital',
          subtitle: 'Monitoreo cardíaco en oído, Cancelación Activa 4x y conexión satelital fuera de red',
          btn1Text: 'Ver AirPods Pro 3',
          productIdTarget: 'airpods-pro-3',
          btn2Text: 'Explorar AirPods',
          categoryTarget: 'airpods'
        },
        {
          id: 'slide-5',
          mediaType: 'image',
          mediaUrl: IMG_IPAD,
          badge: 'Banner 5 • Línea iPad 2026',
          title: 'iPad Pro M5 Tandem OLED & iPad Air • Desde $1.799.000 COP',
          subtitle: 'Pantalla Ultra Retina XDR, Chip M5 con Neural Engine acelerado, compatibilidad con Apple Pencil Pro y Magic Keyboard',
          btn1Text: 'Ver iPad Pro M5',
          productIdTarget: 'ipad-pro-m5',
          btn2Text: 'Explorar 7 Modelos iPad',
          categoryTarget: 'ipad'
        }
      ],
      bentoCards: [
        {
          id: 'bento-iphone',
          icon: 'smartphone',
          chipSpec: 'Chip A20 Pro • 2nm',
          badge: 'Nuevos & Exhibición',
          title: 'iPhone 18 Pro, Duo & Serie 11–17',
          desc: 'Toda la gama iPhone: desde los nuevos 18 Pro Max y Duo Plegable hasta unidades de exhibición garantizadas.',
          priceText: 'Desde $1.099.000',
          btnText: 'Explorar iPhone',
          categoryTarget: 'iphone',
          productIdTarget: 'iphone-18-pro-max',
          img: IMG_IPHONE_PRO,
          darkTheme: true
        },
        {
          id: 'bento-samsung',
          icon: 'phone_android',
          chipSpec: 'Snapdragon 8 Elite • Galaxy AI',
          badge: 'Serie S26 & Serie S25',
          title: 'Samsung Galaxy S26 Ultra & S25',
          desc: 'Cámara cuádruple de 200 MP, chasis de titanio, S-Pen integrado e inteligencia artificial Galaxy AI.',
          priceText: 'Desde $3.499.000',
          btnText: 'Ver Samsung',
          categoryTarget: 'samsung',
          productIdTarget: 'samsung-s26-ultra',
          img: IMG_IPHONE_16,
          darkTheme: false
        },
        {
          id: 'bento-gafas',
          icon: 'eyeglasses',
          chipSpec: 'Cámara 12 MP + Meta AI',
          badge: 'Smart Glasses Oficiales',
          title: 'Gafas Ray-Ban Meta Collection',
          desc: 'Wayfarer, Skyler y Headliner con grabación en primera persona, audio abierto y lentes Transitions.',
          priceText: 'Desde $1.699.000',
          btnText: 'Ver Gafas',
          categoryTarget: 'gafas',
          productIdTarget: 'rayban-meta-wayfarer',
          img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85',
          darkTheme: true
        },
        {
          id: 'bento-mac',
          icon: 'laptop_mac',
          chipSpec: 'Chips M5 Max & M4 Ultra',
          badge: 'Potencia Profesional',
          title: 'MacBook Pro, Air, iMac & Studio',
          desc: 'Estaciones portátiles y de escritorio con pantalla Liquid Retina XDR, Thunderbolt 5 y hasta 24h de batería.',
          priceText: 'Desde $4.199.000',
          btnText: 'Explorar Mac',
          categoryTarget: 'mac',
          productIdTarget: 'macbook-pro-m5',
          img: IMG_MACBOOK,
          darkTheme: false
        },
        {
          id: 'bento-ipad',
          icon: 'tablet_mac',
          chipSpec: 'Tandem OLED • Apple Pencil Pro',
          badge: 'Lienzo Ultra Delgado',
          title: 'iPad Pro, iPad Air & iPad mini',
          desc: 'Pantallas Ultra Retina XDR con potencia de escritorio y compatibilidad total con Apple Pencil Pro.',
          priceText: 'Desde $1.799.000',
          btnText: 'Explorar iPad',
          categoryTarget: 'ipad',
          productIdTarget: 'ipad-pro-m5',
          img: IMG_IPAD,
          darkTheme: false
        },
        {
          id: 'bento-watch',
          icon: 'watch',
          chipSpec: 'Sensores Biométricos + GPS',
          badge: 'Salud & Aventura',
          title: 'Apple Watch Ultra 3, S12 & SE 3',
          desc: 'Caja de titanio aeroespacial, monitoreo avanzado de salud y conexión satelital de emergencia.',
          priceText: 'Desde $1.149.000',
          btnText: 'Ver Watch',
          categoryTarget: 'watch',
          productIdTarget: 'watch-ultra-3',
          img: IMG_WATCH,
          darkTheme: true
        },
        {
          id: 'bento-airpods',
          icon: 'headphones',
          chipSpec: 'Chip H3 • Audio Espacial',
          badge: 'Sonido Lossless ANC',
          title: 'AirPods Pro 3, Max 2 & AirPods 4',
          desc: 'Cancelación activa de ruido inteligente, audio computacional de alta fidelidad y estuche USB-C.',
          priceText: 'Desde $699.000',
          btnText: 'Ver AirPods',
          categoryTarget: 'airpods',
          productIdTarget: 'airpods-pro-3',
          img: IMG_AIRPODS,
          darkTheme: false
        },
        {
          id: 'bento-accesorios',
          icon: 'power',
          chipSpec: '100% Originales Apple',
          badge: 'Carga, Pencil & Rastreo',
          title: 'Cubos 20W/40W, Pencil, Cables & AirTag',
          desc: 'Cubos de carga rápida originales, Apple Pencil Pro/USB-C, cables trenzados USB-C/Lightning y AirTag.',
          priceText: 'Desde $99.000',
          btnText: 'Ver Accesorios',
          categoryTarget: 'accesorios',
          productIdTarget: '',
          img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MU7T2_GEO_US?wid=800&hei=800&fmt=jpeg&qlt=90',
          darkTheme: true
        }
      ],
      deviceCategories: [
        { id: 'iphone', name: 'iPhone', shortName: 'iPhone', subtitle: 'Nuevos y Exhibición', icon: 'smartphone' },
        { id: 'airpods', name: 'AirPods', shortName: 'AirPods', subtitle: 'Pro 3, Max 2 y AirPods 4', icon: 'headphones' },
        { id: 'watch', name: 'Apple Watch', shortName: 'Apple Watch', subtitle: 'Ultra 3, S12 y SE 3', icon: 'watch' },
        { id: 'mac', name: 'Mac', shortName: 'Mac', subtitle: 'MacBook Pro, Air e iMac', icon: 'laptop_mac' },
        { id: 'ipad', name: 'iPad', shortName: 'iPad', subtitle: 'Pro, Air y Mini', icon: 'tablet_mac' },
        { id: 'samsung', name: 'Samsung Galaxy', shortName: 'Samsung', subtitle: 'Serie S26 y Serie S25', icon: 'phone_android' },
        { id: 'gafas', name: 'Gafas Ray-Ban', shortName: 'Gafas Ray-Ban', subtitle: 'Wayfarer, Skyler y Headliner', icon: 'eyeglasses' }
      ],
      accessoryCategories: [
        { id: 'carga', name: 'Cubos de Carga (20W / 40W)' },
        { id: 'pencil', name: 'Apple Pencil (USB-C / Pro)' },
        { id: 'cables', name: 'Cables USB-C & Lightning' },
        { id: 'airtag', name: 'AirTag' }
      ],
      offersHeader: {
        badge: '🔥 Ofertas Relámpago Colombia',
        title: 'Precios Especiales y Combos RedCover',
        subtitle: 'Descuentos directos aplicados en carrito o canalizados por WhatsApp. Desliza con las flechas para ver más.',
        stockAlert: 'Retiro o Envío WhatsApp'
      },
      offers: [
        {
          id: 'offer-1',
          discountBadge: '-18% OFF',
          topTag: 'Retiro o Envío WhatsApp',
          title: 'Combo iPhone 18 Pro (256GB) + Funda MagSafe + Cargador 35W',
          desc: 'Lleva el nuevo buque insignia 2026 listo para usar con protección Carbon Armor y carga rápida original.',
          price: 6199000,
          oldPrice: 7499000,
          progressPercent: 85,
          stockLeftText: 'Quedan 4 combos',
          img: IMG_IPHONE_PRO
        },
        {
          id: 'offer-2',
          discountBadge: '-15% OFF',
          topTag: 'Especial Creativos',
          title: 'Combo MacBook Air M5 13" (16GB/512GB) + AirPods 4 ANC',
          desc: 'Potencia todo tu flujo de trabajo con el chip M5 de 2nm y auriculares con cancelación activa de ruido.',
          price: 5899000,
          oldPrice: 6898000,
          progressPercent: 78,
          stockLeftText: 'Quedan 5 combos',
          img: IMG_MACBOOK
        },
        {
          id: 'offer-3',
          discountBadge: '-22% OFF',
          topTag: 'Pack Ecosistema Pro',
          title: 'Kit MagSafe Total: Cargador MagSafe 25W + Batería + AirTag',
          desc: 'Energía magnética todo el día y localización precisa en la red Encontrar de Apple.',
          price: 799000,
          oldPrice: 1029000,
          progressPercent: 90,
          stockLeftText: 'Últimas 3 uds',
          img: IMG_AIRPODS
        },
        {
          id: 'offer-4',
          discountBadge: '-14% OFF',
          topTag: 'Estudio Digital Pro',
          title: 'Combo iPad Air M4 (11") + Apple Pencil Pro Magnético',
          desc: 'El lienzo definitivo para diseño, arquitectura, notas universitarias e ilustración profesional.',
          price: 3999000,
          oldPrice: 4648000,
          progressPercent: 68,
          stockLeftText: 'Quedan 7 combos',
          img: IMG_IPAD
        },
        {
          id: 'offer-5',
          discountBadge: '-16% OFF',
          topTag: 'Combo Android Flagship',
          title: 'Samsung Galaxy S26 Ultra (256GB) + Cargador 45W + Funda',
          desc: 'Estrena el nuevo Galaxy S26 Ultra con S-Pen integrado, cámara de 200 MP y carga superrápida.',
          price: 6399000,
          oldPrice: 7599000,
          progressPercent: 80,
          stockLeftText: 'Quedan 4 combos',
          img: IMG_IPHONE_PRO
        },
        {
          id: 'offer-6',
          discountBadge: '-19% OFF',
          topTag: 'Salud & Deporte 2026',
          title: 'Pack Apple Watch Series 12 + AirPods Pro 3 (Chip H3)',
          desc: 'Sincronización total de salud cardíaca, temperatura y audio espacial sin pérdida para entrenar al máximo.',
          price: 3199000,
          oldPrice: 3948000,
          progressPercent: 74,
          stockLeftText: 'Quedan 6 packs',
          img: IMG_WATCH
        }
      ],
      accessories: [
        {
          id: 'acc-cubo-20w',
          category: 'carga',
          badge: 'Original Apple',
          badgeColor: 'bg-red-600/90',
          title: 'Cubo de Carga 20W USB-C Original Apple',
          desc: 'Adaptador de corriente USB-C de 20W original sellado en caja. Carga rápida del 0 al 50% en 30 minutos para iPhone y iPad.',
          price: 119000,
          img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MU7T2_GEO_US?wid=800&hei=800&fmt=jpeg&qlt=90'
        },
        {
          id: 'acc-cubo-40w',
          category: 'carga',
          badge: 'Carga Ultra Rápida',
          badgeColor: 'bg-zinc-900/90',
          title: 'Cubo de Carga 40W USB-C Original Apple',
          desc: 'Adaptador de corriente original de 40W para máxima velocidad de carga en iPhone 18 Pro, 17 Pro, 16 Pro, iPad Pro y MacBook Air.',
          price: 189000,
          img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MNWM3?wid=800&hei=800&fmt=jpeg&qlt=90'
        },
        {
          id: 'acc-pencil-usbc',
          category: 'pencil',
          badge: 'Original Apple',
          badgeColor: 'bg-zinc-900/90',
          title: 'Apple Pencil (USB-C) Original',
          desc: 'Precisión milimétrica, baja latencia, sensibilidad a la inclinación y acople magnético para cargar y enlazar por USB-C.',
          price: 449000,
          img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MUWA3?wid=800&hei=800&fmt=jpeg&qlt=90'
        },
        {
          id: 'acc-pencil-pro',
          category: 'pencil',
          badge: 'Gama Pro',
          badgeColor: 'bg-red-600/90',
          title: 'Apple Pencil Pro Original',
          desc: 'Gesto de apretar, rotación de barril, respuesta háptica, puntero flotante y rastreo en la app Encontrar. Original sellado.',
          price: 649000,
          img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MX2D3?wid=800&hei=800&fmt=jpeg&qlt=90'
        },
        {
          id: 'acc-cable-usbc',
          category: 'cables',
          badge: 'Trenzado Original',
          badgeColor: 'bg-emerald-600/90',
          title: 'Cable de Carga USB-C a USB-C Original Apple',
          desc: 'Cable trenzado original de alta resistencia para carga rápida y sincronización en iPhone 15, 16, 17, 18, iPad y MacBook.',
          price: 99000,
          img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MU2G3?wid=800&hei=800&fmt=jpeg&qlt=90'
        },
        {
          id: 'acc-cable-lightning',
          category: 'cables',
          badge: 'Original Certificado',
          badgeColor: 'bg-zinc-900/90',
          title: 'Cable USB-C a Lightning Original Apple',
          desc: 'Cable original de carga rápida para iPhone 11, 12, 13, 14 y AirPods con conector Lightning. 100% original con garantía.',
          price: 99000,
          img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MM0A3?wid=800&hei=800&fmt=jpeg&qlt=90'
        },
        {
          id: 'acc-airtag',
          category: 'airtag',
          badge: 'Rastreo Preciso',
          badgeColor: 'bg-red-600/90',
          title: 'AirTag Original Apple (Unidad & Pack x4)',
          desc: 'Rastreador inteligente con tecnología Ultra Banda Ancha y red Encontrar de Apple para localizar tus llaves, maletas o vehículo.',
          price: 159000,
          img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airtag-single-select-202104?wid=800&hei=800&fmt=jpeg&qlt=90'
        }
      ],
      canjeConfig: {
        version: RETOMA_LIST_VERSION,
        badge: 'Renovación Inteligente RedCover',
        title: 'Plan Canje Oficial:',
        maxText: 'Recibe hasta $3.200.000 COP.',
        desc: 'Guía de precios máximos de retoma. No se reciben equipos con avisos, daños en su carcasa ni pantalla rota (si la batería está por debajo del 84% baja $100.000 COP). Un asesor te dará el valor real al recibirlo.',
        devices: JSON.parse(JSON.stringify(DEFAULT_RETOMA_DEVICES))
      },
      stores: [
        {
          id: 'store-1',
          city: 'Bogotá D.C. • San Andresito de la 38',
          badge: 'Sede Principal • Local 136',
          address: 'Centro Comercial Caribe • Local 136 (San Andresito de la 38)',
          hours: 'Lun - Sáb: 9:30 AM - 7:30 PM | Dom y Festivos: 10:00 AM - 5:00 PM',
          phone: OFFICIAL_WA_DISPLAY
        },
        {
          id: 'store-2',
          city: 'Bogotá D.C. • San Andresito de la 38',
          badge: 'Showroom & Plan Canje • Local 197',
          address: 'Centro Comercial Caribe • Local 197 (San Andresito de la 38)',
          hours: 'Lun - Sáb: 9:30 AM - 7:30 PM | Dom y Festivos: 10:00 AM - 5:00 PM',
          phone: OFFICIAL_WA_DISPLAY
        }
      ]
    };

    let cmsData = JSON.parse(JSON.stringify(defaultCMSData));
    let currentAdminTab = 'iphone16pro';
    let selectedAdminDeviceIndex = 0;
    let selectedAdminOfferIndex = 0;
    let selectedAdminAccessoryIndex = 0;
    let adminDeviceSearchQuery = '';
    let adminDeviceCategoryFilter = 'all';
    let currentAccCategoryFilter = 'all';
    let inlineTextEditingEnabled = false;

    function hydrateLocalCMSCache() {
      try {
        const raw = localStorage.getItem(CMS_STORAGE_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        let hydrated = false;
        if (parsed.devices && Array.isArray(parsed.devices) && parsed.devices.length > 0) {
          allCatalogDevices = parsed.devices;
          hydrated = true;
        }
        if (parsed.cmsData) {
          cmsData = Object.assign(JSON.parse(JSON.stringify(defaultCMSData)), parsed.cmsData);
          if (!cmsData.canjeConfig || cmsData.canjeConfig.version !== RETOMA_LIST_VERSION) {
            cmsData.canjeConfig = JSON.parse(JSON.stringify(defaultCMSData.canjeConfig));
          }
          migrateLegacyCMSData(cmsData);
          hydrated = true;
        }
        return hydrated;
      } catch (err) {
        console.warn('Error cargando estado CMS local:', err);
        return false;
      }
    }

    async function loadCMSState(alreadyRendered = false) {
      const prevSnapshot = JSON.stringify({ devices: allCatalogDevices, cmsData });
      try {
        let data = null;
        if (window.__redcoverCatalogPromise) {
          const p = window.__redcoverCatalogPromise;
          window.__redcoverCatalogPromise = null;
          data = await Promise.race([
            p,
            new Promise(resolve => setTimeout(() => resolve('__TIMEOUT__'), 1200))
          ]);
          if (data === '__TIMEOUT__') {
            if (!alreadyRendered) renderAllCMSContent();
            data = await p;
          }
        } else {
          const res = await fetch('/api/catalog', { cache: 'no-store' });
          if (res.ok) data = await res.json();
        }

        if (data && data.exists && Array.isArray(data.devices) && data.devices.length > 0) {
          allCatalogDevices = data.devices;
          if (data.cmsData) {
            cmsData = Object.assign(JSON.parse(JSON.stringify(defaultCMSData)), data.cmsData);
            if (!cmsData.canjeConfig || cmsData.canjeConfig.version !== RETOMA_LIST_VERSION) {
              cmsData.canjeConfig = JSON.parse(JSON.stringify(defaultCMSData.canjeConfig));
            }
            migrateLegacyCMSData(cmsData);
          }
          try {
            localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify({ devices: allCatalogDevices, cmsData: cmsData }));
          } catch (quotaErr) {}

          const nextSnapshot = JSON.stringify({ devices: allCatalogDevices, cmsData });
          if (!alreadyRendered || nextSnapshot !== prevSnapshot) {
            renderAllCMSContent();
          }
          return;
        }
      } catch (e) {
        console.warn('Fallo al consultar /api/catalog en configurador, usando respaldo local:', e);
      }

      if (!alreadyRendered) {
        renderAllCMSContent();
      }
    }

    async function saveCMSState() {
      try {
        const payload = JSON.stringify({
          devices: allCatalogDevices,
          cmsData: cmsData
        });
        localStorage.setItem(CMS_STORAGE_KEY, payload);
        updateAdminCounters();
      } catch (err) {
        console.warn('Advertencia guardando en localStorage:', err);
        try {
          const keysToClean = ['redcover_cms_data', 'redcover_cms_state_v8', 'redcover_cms_state_v7', 'redcover_cms_backup'];
          keysToClean.forEach(k => localStorage.removeItem(k));
          const payload = JSON.stringify({
            devices: allCatalogDevices,
            cmsData: cmsData
          });
          localStorage.setItem(CMS_STORAGE_KEY, payload);
          updateAdminCounters();
        } catch (innerErr) {
          console.error('Error crítico guardando en localStorage:', innerErr);
        }
      }

      if (!getAdminToken()) {
        showToast('⚠️ Inicia sesión como administrador para guardar en el servidor');
        return;
      }

      try {
        const response = await fetch('/api/catalog', {
          method: 'POST',
          headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({
            devices: allCatalogDevices,
            cmsData: cmsData
          })
        });
        if (response.status === 401) {
          clearAdminToken();
          adminAuthenticated = false;
          showToast('⚠️ Sesión expirada. Ingresa tu clave de administrador nuevamente.');
          return;
        }
        if (!response.ok) {
          console.error('Error guardando en PostgreSQL:', response.status);
          showToast(`⚠️ Error guardando en servidor (${response.status})`);
        }
      } catch (networkErr) {
        console.error('Error de red persistiendo en PostgreSQL:', networkErr);
      }

      try {
        await fetch('/api/sync-to-files', {
          method: 'POST',
          headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({
            devices: allCatalogDevices,
            accessories: (cmsData && cmsData.accessories && cmsData.accessories.length > 0) ? cmsData.accessories : undefined,
            offers: (cmsData && cmsData.offers && cmsData.offers.length > 0) ? cmsData.offers : undefined
          })
        });
      } catch (e) {}
    }

    function updateAdminCounters() {
      const cDev = document.getElementById('adm-count-devices');
      const cOff = document.getElementById('adm-count-offers');
      const cAcc = document.getElementById('adm-count-accessories');
      if (cDev) cDev.innerText = allCatalogDevices.length;
      if (cOff) cOff.innerText = cmsData.offers.length;
      if (cAcc) cAcc.innerText = cmsData.accessories.length;
    }

    // Renderizar toda la página a partir de los datos del CMS
    function renderAllCMSContent() {
      if (typeof initProductConfigurator === 'function') {
        initProductConfigurator();
      }
      if (typeof renderCMSHeroAndTopbar === 'function') renderCMSHeroAndTopbar();
      if (typeof renderCMSCategories === 'function') renderCMSCategories();
      if (typeof renderDevicesCatalog === 'function') {
        renderDevicesCatalog(typeof currentCatalogCategoryFilter !== 'undefined' ? currentCatalogCategoryFilter : 'all');
      }
      if (typeof renderCMSOffers === 'function') renderCMSOffers();
      if (typeof renderCMSAccessories === 'function') {
        renderCMSAccessories(typeof currentAccCategoryFilter !== 'undefined' ? currentAccCategoryFilter : 'all');
      }
      if (typeof renderCMSCanjeAndStores === 'function') renderCMSCanjeAndStores();
      updateAdminCounters();
    }

    let currentHeroSlideIndex = 0;
    let heroAutoSlideTimer = null;
    let currentOffersStartIndex = 0;
    const OFFERS_PER_VIEW = 4;

    function renderCMSHeroAndTopbar() {
      const topbar = document.getElementById('cms-promo-topbar');
      if (topbar) topbar.innerText = cmsData.topbarText;

      const h = cmsData.hero;
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
      setTxt('cms-hero-auth-badge', h.authBadge);
      setTxt('cms-hero-clients-badge', h.clientsBadge);
      setTxt('cms-hero-rating-badge', h.ratingBadge);
      if (!document.getElementById('btn-flagship-18-pro')) { setTxt('cms-hero-title-main', h.titleMain); }
      if (!document.getElementById('btn-flagship-18-pro')) { setTxt('cms-hero-title-gradient', h.titleGradient); }
      setTxt('cms-hero-description', h.description);
      setTxt('cms-hero-cta1', h.cta1Text);
      setTxt('cms-hero-cta2', h.cta2Text);

      renderHeroBannerCarousel();

      const bentoGrid = document.getElementById('bento-ecosystem-grid');
      if (bentoGrid && Array.isArray(cmsData.bentoCards)) {
        bentoGrid.innerHTML = cmsData.bentoCards.map((card, idx) => `
          <div class="rounded-2xl ${card.darkTheme ? 'bg-gradient-to-b from-zinc-900 to-zinc-950 text-white border-zinc-800/90 shadow-md' : 'bg-white text-gray-900 border-gray-200/90 shadow-xs'} p-4 sm:p-4.5 border hover:border-primary/70 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between overflow-hidden relative group h-full">
            ${adminModeActive ? `
              <button type="button" onclick="openAdminTabTo('hero')" class="absolute top-2.5 right-2.5 z-30 px-2.5 py-1 rounded-full bg-primary text-white text-[10px] font-bold shadow-lg flex items-center gap-1">
                <span class="material-symbols-outlined text-xs">edit</span> Editar #${idx + 1}
              </button>
            ` : ''}

            <!-- Top Micro Header & Contenido Superior -->
            <div class="flex flex-col flex-1">
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full ${card.darkTheme ? 'bg-red-500/15 text-red-400 border border-red-500/30' : 'bg-red-50 text-primary border border-red-100'} text-[10px] font-bold uppercase tracking-wider">
                  <span class="material-symbols-outlined text-[12px]">${card.icon || 'devices'}</span>
                  ${card.badge}
                </span>
                <span class="text-[10px] font-mono ${card.darkTheme ? 'text-emerald-400' : 'text-emerald-600'} font-bold">● Oficial</span>
              </div>

              <!-- Compact Luxury Image Showcase con altura fija uniforme -->
              <div class="my-2.5 rounded-xl overflow-hidden h-36 bg-zinc-950 flex items-center justify-center relative cursor-pointer border ${card.darkTheme ? 'border-zinc-800' : 'border-gray-100'}" onclick="if('${card.categoryTarget}'==='accesorios'){document.getElementById('accesorios').scrollIntoView({behavior:'smooth'});}else{filterAndScroll('${card.categoryTarget}');}">
                <img src="${card.img}" alt="${card.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>
                <span class="absolute bottom-2 left-2.5 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono font-semibold text-zinc-200 border border-white/15">
                  ${card.chipSpec || 'Apple Silicon 2026'}
                </span>
              </div>

              <!-- Titulo y Descripcion con alturas fijas de linea para alineacion milimetrica -->
              <h3 class="text-sm sm:text-base font-extrabold tracking-tight leading-snug mt-2 cursor-pointer hover:text-primary transition-colors h-11 line-clamp-2" onclick="if('${card.categoryTarget}'==='accesorios'){document.getElementById('accesorios').scrollIntoView({behavior:'smooth'});}else{filterAndScroll('${card.categoryTarget}');}">${card.title}</h3>
              <p class="text-[11px] ${card.darkTheme ? 'text-zinc-400' : 'text-gray-500'} leading-relaxed mt-1 h-8 line-clamp-2">${card.desc}</p>
            </div>

            <!-- Footer Bar Uniforme: Precios alineados y Botones a la misma altura en todas las tarjetas -->
            <div class="z-10 pt-3 mt-3 border-t ${card.darkTheme ? 'border-zinc-800/80' : 'border-gray-100'} flex flex-col gap-2.5">
              <div class="flex items-center justify-between">
                <span class="text-[10px] uppercase tracking-wider ${card.darkTheme ? 'text-zinc-400' : 'text-gray-500'} font-semibold">Contado o 0%</span>
                <span class="text-xs sm:text-sm font-extrabold ${card.darkTheme ? 'text-white' : 'text-gray-900'}">${card.priceText}</span>
              </div>
              
              <!-- Fila de Botones 100% Simetrica y Alineada -->
              <div class="grid ${card.productIdTarget ? 'grid-cols-2' : 'grid-cols-1'} gap-1.5 w-full">
                ${card.productIdTarget ? `
                  <a href="configuracion.html?id=${card.productIdTarget}" onclick="localStorage.setItem('redcover_selected_device_id', '${card.productIdTarget}')" class="metallic-btn metallic-btn-silver !p-0.5 w-full text-center">
                    <span class="metallic-btn-inner !py-1.5 !px-2 text-[11px] font-bold w-full justify-center">
                      Configurar
                    </span>
                  </a>
                ` : ''}
                <button type="button" onclick="if('${card.categoryTarget}'==='accesorios'){document.getElementById('accesorios').scrollIntoView({behavior:'smooth'});}else{filterAndScroll('${card.categoryTarget}');}" class="metallic-btn metallic-btn-crimson !p-0.5 w-full text-center cursor-pointer">
                  <span class="metallic-btn-inner !py-1.5 !px-2 text-[11px] font-bold w-full justify-center gap-1">
                    ${card.btnText} <span class="material-symbols-outlined text-xs">chevron_right</span>
                  </span>
                </button>
              </div>
            </div>
          </div>
        `).join('');
      }
    }

    function renderHeroBannerCarousel() {
      const viewport = document.getElementById('hero-slides-viewport');
      const dotsBar = document.getElementById('hero-dots-bar');
      if (!viewport) return;

      if (!Array.isArray(cmsData.heroSlides) || cmsData.heroSlides.length === 0) {
        cmsData.heroSlides = JSON.parse(JSON.stringify(defaultCMSData.heroSlides));
      }

      const slides = cmsData.heroSlides;
      if (currentHeroSlideIndex >= slides.length) currentHeroSlideIndex = 0;
      if (currentHeroSlideIndex < 0) currentHeroSlideIndex = slides.length - 1;

      const s = slides[currentHeroSlideIndex];
      const isVideo = s.mediaType === 'video' || (s.mediaUrl && /\.(mp4|webm|ogg)(\?|$)/i.test(s.mediaUrl)) || (s.mediaUrl && s.mediaUrl.startsWith('data:video/'));

      viewport.innerHTML = `
        <div class="w-full h-full relative transition-opacity duration-500">
          ${isVideo ? `
            <video src="${s.mediaUrl}" autoplay muted loop playsinline class="w-full h-full object-cover transition-transform duration-1000 scale-100 hover:scale-105"></video>
          ` : `
            <img src="${s.mediaUrl}" alt="${s.title}" class="w-full h-[360px] md:h-[520px] object-cover transition-transform duration-700">
          `}
          <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent flex flex-col justify-end p-6 md:p-10 text-left">
            <div class="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div class="space-y-1.5 max-w-2xl">
                <div class="flex items-center gap-2">
                  <span class="px-3 py-1 rounded-full bg-red-600/90 text-white text-[10px] font-extrabold uppercase tracking-widest">${s.badge || 'Banner RedCover 2026'}</span>
                  <span class="px-2.5 py-0.5 rounded-full bg-black/60 border border-white/20 text-white text-[10px] font-mono">
                    ${isVideo ? '🎬 Video Corto' : `Banner ${currentHeroSlideIndex + 1} de ${slides.length}`}
                  </span>
                </div>
                <p class="text-white font-extrabold text-xl md:text-2xl tracking-tight">${s.title}</p>
                <p class="text-zinc-300 text-xs md:text-sm">${s.subtitle}</p>
              </div>
              <div class="flex flex-wrap gap-2.5">
                <a href="configuracion.html?id=${s.productIdTarget || 'iphone-18-pro-max'}" onclick="localStorage.setItem('redcover_selected_device_id', '${s.productIdTarget || 'iphone-18-pro-max'}')" class="metallic-btn metallic-btn-silver !p-0.5 text-xs font-extrabold uppercase tracking-wider">
                  ${s.btn1Text || 'Configurar Equipo'}
                </a>
                <button type="button" onclick="filterAndScroll('${s.categoryTarget || 'iphone'}')" class="metallic-btn metallic-btn-crimson !p-0.5 text-xs font-extrabold uppercase tracking-wider">
                  ${s.btn2Text || 'Ver Catálogo'}
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      if (dotsBar) {
        dotsBar.innerHTML = slides.map((slideItem, idx) => `
          <button type="button" onclick="goToHeroSlide(${idx})" class="h-2.5 rounded-full transition-all ${idx === currentHeroSlideIndex ? 'w-8 bg-primary shadow-sm' : 'w-2.5 bg-white/50 hover:bg-white'}" title="Ir a Banner ${idx + 1}"></button>
        `).join('');
      }

      if (heroAutoSlideTimer) clearInterval(heroAutoSlideTimer);
      heroAutoSlideTimer = setInterval(() => {
        if (!adminModeActive) {
          currentHeroSlideIndex = (currentHeroSlideIndex + 1) % cmsData.heroSlides.length;
          renderHeroBannerCarousel();
        }
      }, 7500);
    }

    function prevHeroSlide() {
      if (!cmsData.heroSlides || cmsData.heroSlides.length === 0) return;
      currentHeroSlideIndex = (currentHeroSlideIndex - 1 + cmsData.heroSlides.length) % cmsData.heroSlides.length;
      renderHeroBannerCarousel();
    }

    function nextHeroSlide() {
      if (!cmsData.heroSlides || cmsData.heroSlides.length === 0) return;
      currentHeroSlideIndex = (currentHeroSlideIndex + 1) % cmsData.heroSlides.length;
      renderHeroBannerCarousel();
    }

    function goToHeroSlide(index) {
      currentHeroSlideIndex = index;
      renderHeroBannerCarousel();
    }

    function renderCMSCategories() {
      const quickBar = document.getElementById('quick-categories-bar');
      if (quickBar) {
        const catItems = cmsData.deviceCategories.map(cat => {
          const count = allCatalogDevices.filter(d => d.category === cat.id).length;
          return `
            <button type="button" onclick="filterAndScroll('${cat.id}')" class="group p-3.5 rounded-2xl bg-white border border-gray-200 hover:border-primary hover:shadow-md transition-all flex items-center gap-3 text-left">
              <div class="w-10 h-10 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                <span class="material-symbols-outlined">${cat.icon || 'devices'}</span>
              </div>
              <div>
                <span class="text-xs font-extrabold text-gray-900 block">${cat.shortName || cat.name} (${count})</span>
                <span class="text-[10px] text-gray-500">${cat.subtitle || 'Ver modelos'}</span>
              </div>
            </button>
          `;
        }).join('');

        quickBar.innerHTML = catItems + `
          <a href="#ofertas" class="group p-3.5 rounded-2xl bg-white border border-gray-200 hover:border-primary hover:shadow-md transition-all flex items-center gap-3 text-left">
            <div class="w-10 h-10 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
              <span class="material-symbols-outlined">local_fire_department</span>
            </div>
            <div>
              <span class="text-xs font-extrabold text-gray-900 block">Ofertas (${cmsData.offers.length})</span>
              <span class="text-[10px] text-gray-500">Combos en promo</span>
            </div>
          </a>
          <a href="#canje" class="group p-3.5 rounded-2xl bg-white border border-gray-200 hover:border-primary hover:shadow-md transition-all flex items-center gap-3 text-left">
            <div class="w-10 h-10 rounded-xl bg-red-50 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
              <span class="material-symbols-outlined">swap_horiz</span>
            </div>
            <div>
              <span class="text-xs font-extrabold text-gray-900 block">Plan Canje</span>
              <span class="text-[10px] text-gray-500">Recibimos tu Apple</span>
            </div>
          </a>
        `;
      }

      const devTabs = document.getElementById('device-category-tabs');
      if (devTabs) {
        const allActive = currentCatalogCategoryFilter === 'all';
        let tabsHTML = `
          <button type="button" onclick="filterDevices('all')" data-dev-filter="all" class="dev-tab-btn px-5 py-2.5 rounded-full text-xs ${allActive ? 'font-bold bg-primary text-white shadow-sm' : 'font-semibold bg-white border border-gray-200 text-gray-700 hover:border-primary hover:text-primary'} transition-all whitespace-nowrap">
            Todos los Equipos (${allCatalogDevices.length})
          </button>
        `;
        tabsHTML += cmsData.deviceCategories.map(cat => {
          const count = allCatalogDevices.filter(d => d.category === cat.id).length;
          const isAct = currentCatalogCategoryFilter === cat.id;
          return `
            <button type="button" onclick="filterDevices('${cat.id}')" data-dev-filter="${cat.id}" class="dev-tab-btn px-5 py-2.5 rounded-full text-xs ${isAct ? 'font-bold bg-primary text-white shadow-sm' : 'font-semibold bg-white border border-gray-200 text-gray-700 hover:border-primary hover:text-primary'} transition-all whitespace-nowrap flex items-center gap-1.5">
              <span class="material-symbols-outlined text-base">${cat.icon || 'devices'}</span> ${cat.name} (${count})
            </button>
          `;
        }).join('');
        devTabs.innerHTML = tabsHTML;
      }

      const accFilters = document.getElementById('accessory-filters');
      if (accFilters) {
        const allAccActive = currentAccCategoryFilter === 'all';
        let accHTML = `
          <button onclick="renderCMSAccessories('all')" class="filter-acc-btn px-5 py-2 rounded-full text-xs ${allAccActive ? 'font-bold bg-primary text-white' : 'font-medium bg-white border border-gray-200 text-gray-700 hover:border-primary'} transition-all">
            Todos (${cmsData.accessories.length})
          </button>
        `;
        accHTML += cmsData.accessoryCategories.map(c => {
          const isAct = currentAccCategoryFilter === c.id;
          const cnt = cmsData.accessories.filter(a => a.category === c.id).length;
          return `
            <button onclick="renderCMSAccessories('${c.id}')" class="filter-acc-btn px-5 py-2 rounded-full text-xs ${isAct ? 'font-bold bg-primary text-white' : 'font-medium bg-white border border-gray-200 text-gray-700 hover:border-primary'} transition-all">
              ${c.name} (${cnt})
            </button>
          `;
        }).join('');
        accFilters.innerHTML = accHTML;
      }
    }

    function renderCMSOffers() {
      const oh = cmsData.offersHeader;
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
      setTxt('cms-ofertas-badge', oh.badge);
      setTxt('cms-ofertas-title', oh.title);
      setTxt('cms-ofertas-subtitle', oh.subtitle);
      setTxt('cms-ofertas-stock', oh.stockAlert);

      const grid = document.getElementById('offers-grid');
      if (!grid) return;

      const totalOffers = cmsData.offers.length;
      const maxStart = Math.max(0, totalOffers - OFFERS_PER_VIEW);
      if (currentOffersStartIndex > maxStart) currentOffersStartIndex = maxStart;
      if (currentOffersStartIndex < 0) currentOffersStartIndex = 0;

      const visibleOffers = cmsData.offers.slice(currentOffersStartIndex, currentOffersStartIndex + OFFERS_PER_VIEW);

      const ind = document.getElementById('offers-slide-indicator');
      if (ind) {
        if (totalOffers === 0) {
          ind.innerText = '0 / 0';
        } else {
          const endIdx = Math.min(currentOffersStartIndex + OFFERS_PER_VIEW, totalOffers);
          ind.innerText = `${currentOffersStartIndex + 1}-${endIdx} de ${totalOffers}`;
        }
      }

      const prevBtn = document.getElementById('offers-prev-btn');
      const nextBtn = document.getElementById('offers-next-btn');
      if (prevBtn) {
        prevBtn.disabled = currentOffersStartIndex <= 0;
        prevBtn.classList.toggle('opacity-40', currentOffersStartIndex <= 0);
        prevBtn.classList.toggle('cursor-not-allowed', currentOffersStartIndex <= 0);
      }
      if (nextBtn) {
        nextBtn.disabled = currentOffersStartIndex >= maxStart;
        nextBtn.classList.toggle('opacity-40', currentOffersStartIndex >= maxStart);
        nextBtn.classList.toggle('cursor-not-allowed', currentOffersStartIndex >= maxStart);
      }

      grid.innerHTML = visibleOffers.map((off, localIdx) => {
        const realIdx = currentOffersStartIndex + localIdx;
        return `
        <div class="rounded-2xl bg-zinc-800/95 border border-zinc-700/80 hover:border-red-500/60 p-5 shadow-md hover:shadow-xl transition-all flex flex-col justify-between relative group">
          ${adminModeActive ? `
            <button type="button" onclick="openAdminEditOffer(${realIdx})" class="absolute top-3 right-3 z-30 px-2.5 py-1 rounded-full bg-primary text-white text-[10px] font-bold shadow-lg flex items-center gap-1">
              <span class="material-symbols-outlined text-xs">edit</span> Editar #${realIdx + 1}
            </button>
          ` : ''}
          <div>
            <!-- Imagen Superior Vertical -->
            <div class="w-full h-44 rounded-xl bg-zinc-950 overflow-hidden relative flex items-center justify-center mb-4 border border-zinc-700/60">
              <span class="absolute top-2.5 left-2.5 z-10 px-2.5 py-1 rounded-full bg-red-600 text-white text-[10px] font-extrabold uppercase shadow-sm">${off.discountBadge}</span>
              <span class="absolute bottom-2 right-2 z-10 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[10px] font-bold text-amber-400 border border-amber-500/30">${off.stockLeftText}</span>
              <img src="${off.img}" alt="${off.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
            </div>

            <!-- Etiqueta y Textos Bien Alineados -->
            <div class="space-y-2">
              <span class="inline-block text-[10px] font-mono uppercase text-red-400 font-bold bg-red-500/15 px-2.5 py-0.5 rounded-full border border-red-500/30">${off.topTag}</span>
              <h3 class="text-sm font-extrabold text-white leading-snug line-clamp-2 min-h-[2.5rem]">${off.title}</h3>
              <p class="text-xs text-zinc-400 leading-relaxed line-clamp-2 min-h-[2rem]">${off.desc}</p>
            </div>
          </div>

          <div class="pt-4 mt-4 border-t border-zinc-700/70 space-y-3">
            <div class="w-full bg-zinc-700 h-1.5 rounded-full overflow-hidden">
              <div class="bg-gradient-to-r from-red-500 to-amber-500 h-full rounded-full" style="width: ${off.progressPercent || 80}%"></div>
            </div>
            <div class="flex items-end justify-between gap-2">
              <div>
                <span class="text-[11px] text-zinc-400 line-through block">${formatCOP(off.oldPrice)}</span>
                <span class="text-lg font-extrabold text-white">${formatCOP(off.price)}</span>
              </div>
              <button type="button" onclick="directFinanceWhatsApp('${off.title.replace(/'/g, "\\'")}', ${off.price})" class="p-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/30 transition-colors shrink-0" title="Financiar Oferta por WhatsApp">
                <span class="material-symbols-outlined text-base">chat</span>
              </button>
            </div>
            <button type="button" onclick="addToCart('${off.title.replace(/'/g, "\\'")}', ${off.price}, '${off.img}')" class="w-full py-2.5 rounded-xl crimson-btn text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm">
              <span class="material-symbols-outlined text-sm">shopping_bag</span> Aprovechar Oferta
            </button>
          </div>
        </div>
        `;
      }).join('');
    }

    function prevOffersSlide() {
      if (currentOffersStartIndex > 0) {
        currentOffersStartIndex = Math.max(0, currentOffersStartIndex - 1);
        renderCMSOffers();
      } else {
        showToast('Estás en el inicio de las ofertas especiales');
      }
    }

    function nextOffersSlide() {
      const maxStart = Math.max(0, cmsData.offers.length - OFFERS_PER_VIEW);
      if (currentOffersStartIndex < maxStart) {
        currentOffersStartIndex = Math.min(maxStart, currentOffersStartIndex + 1);
        renderCMSOffers();
      } else {
        showToast('Ya estás viendo las últimas ofertas disponibles');
      }
    }

    function renderCMSAccessories(filterCat = 'all') {
      currentAccCategoryFilter = filterCat;
      renderCMSCategories();
      renderRecommendedAccessories();
      const grid = document.getElementById('accessories-grid');
      if (!grid) return;

      const list = filterCat === 'all'
        ? cmsData.accessories
        : cmsData.accessories.filter(a => a.category === filterCat);

      grid.innerHTML = list.map(acc => {
        const realIdx = cmsData.accessories.findIndex(item => item.id === acc.id);
        return `
          <div class="acc-card rounded-2xl bg-white p-5 flex flex-col justify-between group border border-gray-200 hover:border-primary/50 transition-all shadow-sm relative" data-category="${acc.category}">
            ${adminModeActive ? `
              <button type="button" onclick="openAdminEditAccessory(${realIdx})" class="absolute top-3 right-3 z-30 px-2.5 py-1 rounded-full bg-zinc-900 hover:bg-primary text-white text-[10px] font-bold shadow-lg flex items-center gap-1">
                <span class="material-symbols-outlined text-xs">edit</span> Editar
              </button>
            ` : ''}
            <div>
              <div class="relative h-44 rounded-xl overflow-hidden bg-zinc-900 mb-4 flex items-center justify-center">
                <span class="absolute top-2 left-2 z-10 px-2.5 py-0.5 rounded-full ${acc.badgeColor || 'bg-red-600/90'} text-[10px] font-bold text-white uppercase">${acc.badge}</span>
                <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="${acc.title}" src="${acc.img}">
              </div>
              <h3 class="text-sm font-bold text-gray-900">${acc.title}</h3>
              <p class="text-xs text-gray-500 mt-1">${acc.desc}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
              <span class="text-sm font-extrabold text-gray-900">${formatCOP(acc.price)}</span>
              <div class="flex items-center gap-1.5">
                <button onclick="addToCart('${acc.title.replace(/'/g, "\\'")}', ${acc.price}, '${acc.img}')" class="px-3 py-1.5 rounded-lg crimson-btn text-white text-xs font-bold transition-all">Agregar</button>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderCMSCanjeAndStores() {
      const c = cmsData.canjeConfig;
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.innerText = val; };
      setTxt('cms-canje-badge', c.badge);
      setTxt('cms-canje-title', c.title);
      setTxt('cms-canje-max', c.maxText);
      setTxt('cms-canje-desc', c.desc);

      const sel = document.getElementById('device-select');
      if (sel && Array.isArray(c.devices) && c.devices.length > 0) {
        sel.innerHTML = c.devices.map(d => `<option value="${d.value}">${d.name} — Hasta ${formatCOP(d.value)}</option>`).join('');
        recalculateCanje();
      }

      const tradeInSel = document.getElementById('tradein-device-select');
      if (tradeInSel && Array.isArray(c.devices) && c.devices.length > 0) {
        const prevVal = tradeInSel.value;
        tradeInSel.innerHTML = '<option value="0">Seleccionar dispositivo...</option>' +
          c.devices.map(d => `<option value="${d.value}">${d.name} — Máx ${formatCOP(d.value)}</option>`).join('');
        if (prevVal && prevVal !== '0') tradeInSel.value = prevVal;
      }

      const storesGrid = document.getElementById('stores-grid');
      if (storesGrid && Array.isArray(cmsData.stores)) {
        storesGrid.innerHTML = cmsData.stores.map((st, idx) => `
          <div class="rounded-2xl bg-white p-5 border border-gray-200 shadow-sm hover:border-primary transition-all space-y-3 relative">
            ${adminModeActive ? `
              <button type="button" onclick="openAdminTabTo('canje')" class="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-zinc-900 hover:bg-primary text-white text-[10px] font-bold">
                ✏️ Editar
              </button>
            ` : ''}
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-0.5 rounded-full bg-red-50 text-primary text-[10px] font-bold uppercase">${st.badge}</span>
              <span class="material-symbols-outlined text-primary text-xl">storefront</span>
            </div>
            <h3 class="text-base font-extrabold text-gray-900">${st.city}</h3>
            <p class="text-xs text-gray-600 font-medium">${st.address}</p>
            <p class="text-[11px] text-gray-500">${st.hours}</p>
            <div class="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
              <span class="font-bold text-gray-800">${st.phone}</span>
              <a href="https://wa.me/${cmsData.whatsappNumber}?text=Hola%20RedCover%2C%20quiero%20visitar%20la%20tienda%20de%20${encodeURIComponent(st.city)}" target="_blank" class="text-primary font-bold hover:underline flex items-center gap-0.5">
                Agendar <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
          </div>
        `).join('');
      }
    }

    // ==========================================
    // FUNCIONES DE APERTURA, CONTRASEÑA Y EDICIÓN DEL PANEL ADMIN
    // ==========================================
    async function openAdminPanel(initialTab = null) {
      closeMegaMenu();
      if (!adminAuthenticated && getAdminToken()) {
        adminAuthenticated = await verifyAdminSession();
      }
      if (!adminAuthenticated) {
        pendingAdminTabAfterAuth = initialTab;
        const loginModal = document.getElementById('admin-login-modal');
        const passInput = document.getElementById('admin-password-input');
        const errEl = document.getElementById('admin-login-error');
        if (errEl) errEl.classList.add('hidden');
        if (passInput) passInput.value = '';
        if (loginModal) {
          loginModal.classList.remove('hidden');
          loginModal.classList.add('flex');
          setTimeout(() => { if (passInput) passInput.focus(); }, 80);
        }
        return;
      }

      launchAuthenticatedAdminPanel(initialTab);
    }

    let adminTargetManuallySelected = false;

    function launchAuthenticatedAdminPanel(initialTab = null) {
      adminModeActive = true;
      adminTargetManuallySelected = false;
      const floatBar = document.getElementById('admin-floating-bar');
      if (floatBar) {
        floatBar.classList.remove('hidden');
        floatBar.classList.add('flex');
      }
      renderAllCMSContent();

      if (initialTab) currentAdminTab = initialTab;
      switchAdminTab(currentAdminTab);

      const modal = document.getElementById('admin-cms-modal');
      if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
    }

    async function submitAdminPassword(event) {
      if (event) event.preventDefault();
      const passInput = document.getElementById('admin-password-input');
      const errEl = document.getElementById('admin-login-error');
      const submitBtn = event && event.target ? event.target.querySelector('button[type="submit"]') : null;
      const entered = passInput ? passInput.value.trim() : '';
      if (!entered) return;

      if (errEl) errEl.classList.add('hidden');
      if (submitBtn) submitBtn.disabled = true;

      try {
        await loginAdminWithServer(entered);
        adminAuthenticated = true;
        closeAdminLoginModal();
        showToast('Acceso Administrador Autorizado');
        launchAuthenticatedAdminPanel(pendingAdminTabAfterAuth);
        pendingAdminTabAfterAuth = null;
      } catch (err) {
        adminAuthenticated = false;
        clearAdminToken();
        if (errEl) {
          errEl.textContent = '❌ ' + (err.message || 'Contraseña incorrecta. Intenta nuevamente.');
          errEl.classList.remove('hidden');
        }
        if (passInput) {
          passInput.value = '';
          passInput.focus();
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    }

    function closeAdminLoginModal() {
      const loginModal = document.getElementById('admin-login-modal');
      if (loginModal) {
        loginModal.classList.add('hidden');
        loginModal.classList.remove('flex');
      }
    }

    function toggleAdminPassVisibility() {
      const passInput = document.getElementById('admin-password-input');
      const icon = document.getElementById('admin-pass-eye');
      if (!passInput) return;
      if (passInput.type === 'password') {
        passInput.type = 'text';
        if (icon) icon.innerText = 'visibility_off';
      } else {
        passInput.type = 'password';
        if (icon) icon.innerText = 'visibility';
      }
    }

    function closeAdminPanel() {
      const modal = document.getElementById('admin-cms-modal');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    }

    function enableLiveEditOverlays() {
      adminModeActive = true;
      closeAdminPanel();
      renderAllCMSContent();
      showToast('Modo Edición en Vivo activado: Haz clic en "Editar" sobre cualquier producto o sección.');
    }

    function exitAdminMode() {
      adminModeActive = false;
      adminAuthenticated = false;
      clearAdminToken();
      if (inlineTextEditingEnabled) toggleInlineTextEditing();
      const floatBar = document.getElementById('admin-floating-bar');
      if (floatBar) {
        floatBar.classList.add('hidden');
        floatBar.classList.remove('flex');
      }
      closeAdminPanel();
      renderAllCMSContent();
      showToast('Sesión de Administrador cerrada');
    }

    function toggleInlineTextEditing() {
      inlineTextEditingEnabled = !inlineTextEditingEnabled;
      const statusEl = document.getElementById('inline-edit-status');
      const editableNodes = document.querySelectorAll('h1, h2, h3, p, span');
      editableNodes.forEach(node => {
        if (!node.closest('#admin-cms-modal') && !node.closest('#admin-floating-bar')) {
          node.contentEditable = inlineTextEditingEnabled ? 'true' : 'false';
          if (inlineTextEditingEnabled) {
            node.classList.add('hover:outline-dashed', 'hover:outline-1', 'hover:outline-red-400', ' rounded');
          } else {
            node.classList.remove('hover:outline-dashed', 'hover:outline-1', 'hover:outline-red-400');
          }
        }
      });
      if (statusEl) {
        statusEl.innerText = inlineTextEditingEnabled ? 'Edición Textos: ON (Clic en cualquier texto)' : 'Edición Textos: OFF';
      }
      showToast(inlineTextEditingEnabled ? 'Ahora puedes hacer clic sobre cualquier texto de la página para escribir directamente' : 'Edición directa de textos desactivada');
    }

    function openAdminEditDevice(index) {
      selectedAdminDeviceIndex = index;
      openAdminPanel('devices');
    }

    function openAdminEditOffer(index) {
      selectedAdminOfferIndex = index;
      openAdminPanel('offers');
    }

    function openAdminEditAccessory(index) {
      selectedAdminAccessoryIndex = index;
      openAdminPanel('accessories');
    }

    function openAdminTabTo(tab) {
      openAdminPanel(tab);
    }

    // Compresor Automático de Imágenes Canvas para Administrador (Evita desborde de localStorage)
    function compressImageFile(file, maxWidth = 800, quality = 0.70, callback) {
      if (!file.type || !file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => callback(e.target.result);
        reader.readAsDataURL(file);
        return;
      }

      const reader = new FileReader();
      reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          if (width > maxWidth || height > maxWidth) {
            if (width > height) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            } else {
              width = Math.round((width * maxWidth) / height);
              height = maxWidth;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Exportar en JPEG optimizado ultra ligero (~25KB-45KB)
          const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
          callback(compressedDataUrl);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }

    // Subida genérica de imágenes desde la PC: prioriza /api/upload-image (WebP en servidor) con fallback local
    async function handleAdminImageUpload(fileInput, targetInputId, previewImgId) {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;

      showToast('Subiendo y optimizando imagen...');

      const applyUploadedUrl = (finalUrl) => {
        const urlInput = document.getElementById(targetInputId);
        const previewImg = document.getElementById(previewImgId);
        if (urlInput) urlInput.value = finalUrl;
        if (previewImg) previewImg.src = finalUrl;

        // Auto-guardado instantáneo según el contexto
        if (targetInputId.startsWith('adm-bento-img-')) {
          const bentoIdx = parseInt(targetInputId.replace('adm-bento-img-', ''), 10);
          if (!isNaN(bentoIdx) && cmsData.bentoCards && cmsData.bentoCards[bentoIdx]) {
            cmsData.bentoCards[bentoIdx].img = finalUrl;
            saveCMSState();
            if (typeof renderCMSHeroAndTopbar === 'function') renderCMSHeroAndTopbar();
            showToast(`✅ Imagen de Tarjeta Bento #${bentoIdx + 1} guardada y actualizada`);
            return;
          }
        } else if (targetInputId === 'adm-off-img') {
          if (cmsData.offers && cmsData.offers[selectedAdminOfferIndex]) {
            cmsData.offers[selectedAdminOfferIndex].img = finalUrl;
            saveCMSState();
            if (typeof renderCMSOffers === 'function') renderCMSOffers();
            showToast('✅ Imagen de Oferta guardada y actualizada');
            return;
          }
        } else if (targetInputId === 'adm-dev-img') {
          if (allCatalogDevices && allCatalogDevices[selectedAdminDeviceIndex]) {
            allCatalogDevices[selectedAdminDeviceIndex].img = finalUrl;
            saveCMSState();
            if (typeof renderDevicesCatalog === 'function') renderDevicesCatalog(currentCatalogCategoryFilter);
            showToast('✅ Imagen de Producto guardada y actualizada');
            return;
          }
        } else if (targetInputId === 'adm-acc-img') {
          if (cmsData.accessories && cmsData.accessories[selectedAdminAccessoryIndex]) {
            cmsData.accessories[selectedAdminAccessoryIndex].img = finalUrl;
            saveCMSState();
            if (typeof renderCMSAccessories === 'function') renderCMSAccessories(currentAccCategoryFilter);
            showToast('✅ Imagen de Accesorio guardada y actualizada');
            return;
          }
        } else if (targetInputId === 'adm-i16-img') {
          const targetId = document.getElementById('adm-i16-target-device')?.value || 'iphone-16-pro';
          const targetDev = allCatalogDevices.find(d => d.id === targetId);
          if (targetDev) {
            targetDev.img = finalUrl;
            saveCMSState();
            if (typeof initProductConfigurator === 'function') initProductConfigurator();
            showToast('✅ Imagen principal guardada');
            return;
          }
        } else if (targetInputId.startsWith('adm-i16-col-img-')) {
          const colIdx = parseInt(targetInputId.replace('adm-i16-col-img-', ''), 10);
          const targetId = document.getElementById('adm-i16-target-device')?.value || cmsData.iphone16proConfig?.baseDeviceId || 'iphone-16-pro';
          const targetDev = allCatalogDevices.find(d => d.id === targetId);
          if (targetDev && !isNaN(colIdx)) {
            targetDev.colorImages = Array.isArray(targetDev.colorImages) ? targetDev.colorImages : [];
            targetDev.colorImages[colIdx] = finalUrl;
            if (Array.isArray(targetDev.colors) && targetDev.colors[colIdx]) {
              targetDev.colors[colIdx].img = finalUrl;
            }
            saveCMSState();
            if (typeof initProductConfigurator === 'function') initProductConfigurator();
            showToast(`✅ Foto de Color #${colIdx + 1} guardada en servidor`);
            return;
          }
        }

        showToast('✅ Imagen lista y optimizada.');
      };

      try {
        const formData = new FormData();
        formData.append('image', file);
        const res = await fetch('/api/upload-image', {
          method: 'POST',
          headers: getAdminAuthHeaders(),
          body: formData
        });
        if (res.status === 401) {
          showToast('⚠️ Sesión expirada. Inicia sesión nuevamente para subir imágenes.');
          return;
        }
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.url) {
            applyUploadedUrl(data.url);
            return;
          }
        }
      } catch (err) {
        console.warn('Fallback a compresión local:', err);
      }

      compressImageFile(file, 750, 0.68, applyUploadedUrl);
    }

    async function handleAdminHeroMediaUpload(fileInput, slideIdx) {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const isVideoFile = (file.type && file.type.startsWith('video/')) || /\.(mp4|webm|ogg|mov|m4v|avi|mkv)$/i.test(file.name);
      const typeSelect = document.getElementById(`adm-slide-type-${slideIdx}`);
      if (typeSelect) {
        typeSelect.value = isVideoFile ? 'video' : 'image';
      }

      const applyMediaToSlide = (finalUrl, mediaType) => {
        const urlInput = document.getElementById(`adm-slide-url-${slideIdx}`);
        if (urlInput) urlInput.value = finalUrl;
        if (cmsData.heroSlides && cmsData.heroSlides[slideIdx]) {
          cmsData.heroSlides[slideIdx].mediaType = mediaType;
          cmsData.heroSlides[slideIdx].mediaUrl = finalUrl;
          currentHeroSlideIndex = slideIdx;
          saveCMSState();
          if (typeof renderHeroBannerCarousel === 'function') renderHeroBannerCarousel();
        }
      };

      if (isVideoFile) {
        showToast('⏳ Subiendo video al servidor (assets/videos/)...');
        try {
          const formData = new FormData();
          formData.append('video', file);
          const res = await fetch('/api/upload-video', {
            method: 'POST',
            headers: getAdminAuthHeaders(),
            body: formData
          });
          if (res.ok) {
            const data = await res.json();
            applyMediaToSlide(data.url, 'video');
            showToast(`🎬 Video (${data.sizeMB} MB) guardado permanentemente en el servidor`);
            return;
          }
        } catch (err) {
          console.warn('Fallback video local:', err);
        }
        const reader = new FileReader();
        reader.onload = function(evt) {
          applyMediaToSlide(evt.target.result, 'video');
          showToast(`✅ Video de Banner #${slideIdx + 1} guardado`);
        };
        reader.readAsDataURL(file);
      } else {
        showToast('🚀 Optimizando imagen de banner a WebP...');
        try {
          const formData = new FormData();
          formData.append('image', file);
          const res = await fetch('/api/upload-image', {
            method: 'POST',
            headers: getAdminAuthHeaders(),
            body: formData
          });
          if (res.ok) {
            const data = await res.json();
            applyMediaToSlide(data.url, 'image');
            showToast(`✨ Imagen WebP (${data.sizeKB} KB) guardada en el banner`);
            return;
          }
        } catch (err) {
          console.warn('Fallback imagen banner local:', err);
        }
        compressImageFile(file, 920, 0.68, function(dataUrl) {
          applyMediaToSlide(dataUrl, 'image');
          showToast(`✅ Imagen de Banner #${slideIdx + 1} guardada`);
        });
      }
    }

    function switchAdminTab(tab) {
      currentAdminTab = tab;
      document.querySelectorAll('.admin-tab-btn').forEach(btn => {
        if (btn.getAttribute('data-admin-tab') === tab) {
          btn.className = "admin-tab-btn px-4 py-2 rounded-xl text-xs font-bold bg-primary text-white shadow-sm flex items-center gap-1.5 whitespace-nowrap";
        } else {
          btn.className = "admin-tab-btn px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-gray-200 text-gray-700 hover:border-primary flex items-center gap-1.5 whitespace-nowrap";
        }
      });

      const container = document.getElementById('admin-tab-content');
      if (!container) return;

      if (tab === 'devices') renderAdminDevicesTab(container);
      else if (tab === 'offers') renderAdminOffersTab(container);
      else if (tab === 'accessories') renderAdminAccessoriesTab(container);
      else if (tab === 'categories') renderAdminCategoriesTab(container);
      else if (tab === 'hero') renderAdminHeroTab(container);
      else if (tab === 'canje') renderAdminCanjeTab(container);
      else if (tab === 'iphone16pro') renderAdminIphone16ProTab(container);
      else if (tab === 'vanguardia' && typeof renderAdminVanguardiaTab === 'function') renderAdminVanguardiaTab(container);
      else if (tab === 'faqs' && typeof renderAdminFaqsTab === 'function') renderAdminFaqsTab(container);
    }

    // ==========================================
    // TAB 1: GESTIÓN DE PRODUCTOS (CATÁLOGO PRINCIPAL)
    // ==========================================
    function renderAdminDevicesTab(container) {
      if (selectedAdminDeviceIndex >= allCatalogDevices.length) selectedAdminDeviceIndex = 0;
      const dev = allCatalogDevices[selectedAdminDeviceIndex] || allCatalogDevices[0];

      const filteredList = allCatalogDevices.map((d, idx) => ({ ...d, idx })).filter(item => {
        const matchesCat = adminDeviceCategoryFilter === 'all' || item.category === adminDeviceCategoryFilter;
        const matchesQ = adminDeviceSearchQuery.trim() === '' ||
          item.title.toLowerCase().includes(adminDeviceSearchQuery.toLowerCase()) ||
          item.badge.toLowerCase().includes(adminDeviceSearchQuery.toLowerCase());
        return matchesCat && matchesQ;
      });

      container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <!-- Columna Izquierda: Lista de Productos -->
          <div class="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-4 flex flex-col h-[68vh]">
            <div class="flex items-center justify-between gap-2 mb-3">
              <h4 class="text-sm font-extrabold text-gray-900">Catálogo de Productos (${filteredList.length})</h4>
              <button type="button" onclick="createNewAdminDevice()" class="px-3 py-1.5 rounded-xl crimson-btn text-white text-xs font-bold flex items-center gap-1">
                <span class="material-symbols-outlined text-sm">add</span> Nuevo Producto
              </button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
              <input type="text" placeholder="Buscar producto..." value="${adminDeviceSearchQuery}" oninput="adminDeviceSearchQuery=this.value; renderAdminDevicesTab(document.getElementById('admin-tab-content'))" class="px-3 py-2 rounded-xl border border-gray-300 text-xs">
              <select onchange="adminDeviceCategoryFilter=this.value; renderAdminDevicesTab(document.getElementById('admin-tab-content'))" class="px-3 py-2 rounded-xl border border-gray-300 text-xs font-semibold bg-white">
                <option value="all" ${adminDeviceCategoryFilter === 'all' ? 'selected' : ''}>Todas las Categorías</option>
                ${cmsData.deviceCategories.map(c => `<option value="${c.id}" ${adminDeviceCategoryFilter === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
              </select>
            </div>

            <div class="flex-1 overflow-y-auto space-y-2 pr-1">
              ${filteredList.map(item => `
                <div onclick="selectedAdminDeviceIndex=${item.idx}; renderAdminDevicesTab(document.getElementById('admin-tab-content'))" class="p-2.5 rounded-xl border ${item.idx === selectedAdminDeviceIndex ? 'border-primary bg-red-50/60 ring-1 ring-primary' : 'border-gray-200 hover:bg-gray-50'} flex items-center justify-between gap-2.5 cursor-pointer transition-all">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <img src="${item.img}" class="w-11 h-11 rounded-lg object-cover bg-zinc-900 shrink-0">
                    <div class="min-w-0">
                      <span class="text-[10px] font-bold uppercase text-primary block">${item.category.toUpperCase()} • ${typeof getDeviceCondition === 'function' && getDeviceCondition(item) ? (getDeviceCondition(item) === 'exhibicion' ? 'EXHIBICIÓN' : 'NUEVO') + ' • ' : ''}${item.badge}</span>
                      <h5 class="text-xs font-bold text-gray-900 truncate">${item.title}</h5>
                      <p class="text-[11px] font-extrabold text-gray-600">${formatCOP(item.price)}</p>
                    </div>
                  </div>
                  <span class="material-symbols-outlined text-gray-400 text-base">chevron_right</span>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Columna Derecha: Formulario de Edición Completa -->
          <div class="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-5 overflow-y-auto h-[68vh]">
            ${dev ? `
              <div class="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-gray-200">
                <div>
                  <span class="text-[10px] font-bold uppercase text-primary">Editando Producto #${selectedAdminDeviceIndex + 1}</span>
                  <h4 class="text-base font-extrabold text-gray-900">${dev.title}</h4>
                </div>
                <div class="flex items-center gap-2">
                  <button type="button" onclick="duplicateAdminDevice(${selectedAdminDeviceIndex})" class="px-3 py-1.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold flex items-center gap-1">
                    <span class="material-symbols-outlined text-sm">content_copy</span> Duplicar
                  </button>
                  <button type="button" onclick="deleteAdminDevice(${selectedAdminDeviceIndex})" class="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold flex items-center gap-1 transition-colors">
                    <span class="material-symbols-outlined text-sm">delete</span> Eliminar
                  </button>
                </div>
              </div>

              <div class="space-y-4 text-xs">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Nombre / Modelo del Producto *</label>
                    <input id="adm-dev-title" type="text" value="${dev.title.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-semibold">
                  </div>
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Categoría *</label>
                    <select id="adm-dev-category" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-semibold bg-white">
                      ${cmsData.deviceCategories.map(c => `<option value="${c.id}" ${dev.category === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
                    </select>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Precio Contado (COP) *</label>
                    <input id="adm-dev-price" type="number" step="1000" value="${dev.price}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold text-primary">
                  </div>
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Condición (Etiqueta)</label>
                    <select id="adm-dev-condition" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold bg-white">
                      <option value="" ${!dev.condition ? 'selected' : ''}>Automático (${typeof getDeviceCondition === 'function' && getDeviceCondition({ ...dev, condition: '' }) === 'exhibicion' ? 'Exhibición' : 'Nuevo'})</option>
                      <option value="nuevo" ${dev.condition === 'nuevo' ? 'selected' : ''}>Nuevo</option>
                      <option value="exhibicion" ${dev.condition === 'exhibicion' ? 'selected' : ''}>Exhibición</option>
                      <option value="none" ${dev.condition === 'none' ? 'selected' : ''}>Sin etiqueta</option>
                    </select>
                  </div>
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Etiqueta Superior (Badge)</label>
                    <input id="adm-dev-badge" type="text" value="${dev.badge.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
                  </div>
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Estado de Stock</label>
                    <input id="adm-dev-stock" type="text" value="${(dev.stockStatus || '● En Stock').replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 text-emerald-700 font-bold">
                  </div>
                </div>

                <!-- Imagen con Vista Previa y Subida de Archivo -->
                <div class="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row items-center gap-4">
                  <img id="adm-dev-img-preview" src="${dev.img}" class="w-24 h-24 rounded-xl object-cover bg-zinc-950 shrink-0 border border-gray-300">
                  <div class="flex-1 w-full space-y-2">
                    <label class="block font-bold text-gray-700">Imagen del Producto (URL o Subir desde tu PC)</label>
                    <input id="adm-dev-img" type="text" value="${dev.img}" oninput="document.getElementById('adm-dev-img-preview').src=this.value" class="w-full px-3 py-2 rounded-xl border border-gray-300 bg-white text-[11px]" placeholder="https://...">
                    <div class="flex flex-wrap items-center gap-2">
                      <label class="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-primary text-white text-[11px] font-bold cursor-pointer inline-flex items-center gap-1">
                        <span class="material-symbols-outlined text-sm">upload_file</span> Subir Foto desde PC
                        <input type="file" accept="image/*" class="hidden" onchange="handleAdminImageUpload(this, 'adm-dev-img', 'adm-dev-img-preview')">
                      </label>
                      <button type="button" onclick="document.getElementById('adm-dev-img').value=IMG_IPHONE_PRO; document.getElementById('adm-dev-img-preview').src=IMG_IPHONE_PRO;" class="px-2.5 py-1 rounded-lg bg-white border border-gray-300 text-[10px] font-semibold">Usar Foto iPhone Pro</button>
                      <button type="button" onclick="document.getElementById('adm-dev-img').value=IMG_MACBOOK; document.getElementById('adm-dev-img-preview').src=IMG_MACBOOK;" class="px-2.5 py-1 rounded-lg bg-white border border-gray-300 text-[10px] font-semibold">Usar Foto Mac</button>
                      <button type="button" onclick="document.getElementById('adm-dev-img').value=IMG_IPAD; document.getElementById('adm-dev-img-preview').src=IMG_IPAD;" class="px-2.5 py-1 rounded-lg bg-white border border-gray-300 text-[10px] font-semibold">Usar Foto iPad</button>
                      <button type="button" onclick="document.getElementById('adm-dev-img').value=IMG_WATCH; document.getElementById('adm-dev-img-preview').src=IMG_WATCH;" class="px-2.5 py-1 rounded-lg bg-white border border-gray-300 text-[10px] font-semibold">Usar Foto Watch</button>
                    </div>
                  </div>
                </div>

                <div>
                  <label class="block font-bold text-gray-700 mb-1">Descripción Corta</label>
                  <textarea id="adm-dev-desc" rows="2" class="w-full px-3 py-2 rounded-xl border border-gray-300">${dev.shortDesc}</textarea>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Especificaciones (1 por línea)</label>
                    <textarea id="adm-dev-specs" rows="4" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-mono text-[11px]">${(dev.specs || []).join('\n')}</textarea>
                  </div>
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Versiones / Capacidades / Colores (1 por línea)</label>
                    <textarea id="adm-dev-variants" rows="4" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-mono text-[11px]">${(dev.variants || []).join('\n')}</textarea>
                  </div>
                </div>

                <div class="pt-3 border-t border-gray-200 flex items-center justify-end gap-3">
                  <button type="button" onclick="saveAdminDeviceChanges(${selectedAdminDeviceIndex})" class="px-6 py-3 rounded-full crimson-btn text-white text-xs font-extrabold uppercase tracking-wider shadow-lg flex items-center gap-2">
                    <span class="material-symbols-outlined text-base">save</span> Guardar Cambios del Producto
                  </button>
                </div>
              </div>
            ` : '<p class="text-xs text-gray-500">Selecciona o crea un producto.</p>'}
          </div>
        </div>
      `;
    }

    function saveAdminDeviceChanges(idx) {
      const dev = allCatalogDevices[idx];
      if (!dev) return;
      dev.title = document.getElementById('adm-dev-title').value.trim() || dev.title;
      dev.category = document.getElementById('adm-dev-category').value;
      dev.price = parseInt(document.getElementById('adm-dev-price').value, 10) || 0;
      const condEl = document.getElementById('adm-dev-condition');
      if (condEl) {
        if (condEl.value) dev.condition = condEl.value;
        else delete dev.condition;
      }
      dev.badge = document.getElementById('adm-dev-badge').value.trim() || 'Apple Oficial';
      dev.stockStatus = document.getElementById('adm-dev-stock').value.trim() || '● En Stock';
      dev.img = document.getElementById('adm-dev-img').value.trim() || IMG_IPHONE_PRO;
      dev.shortDesc = document.getElementById('adm-dev-desc').value.trim();
      dev.specs = document.getElementById('adm-dev-specs').value.split('\n').map(s => s.trim()).filter(Boolean);
      dev.variants = document.getElementById('adm-dev-variants').value.split('\n').map(s => s.trim()).filter(Boolean);

      saveCMSState();
      renderAllCMSContent();
      renderAdminDevicesTab(document.getElementById('admin-tab-content'));
      showToast(`¡Producto "${dev.title}" actualizado correctamente!`);
    }

    function createNewAdminDevice() {
      const newDev = {
        id: 'producto-' + Date.now(),
        category: adminDeviceCategoryFilter === 'all' ? 'iphone' : adminDeviceCategoryFilter,
        badge: 'Nuevo 2026',
        title: 'Nuevo Producto Apple 2026',
        price: 3999000,
        img: IMG_IPHONE_PRO,
        shortDesc: 'Descripción del nuevo producto original con garantía de 1 año en Colombia.',
        specs: ['Chip de última generación Apple', 'Pantalla Retina XDR', 'Garantía Oficial 1 Año en Colombia'],
        variants: ['128GB - Negro Espacial - $3.999.000', '256GB - Plata - $4.499.000']
      };
      allCatalogDevices.unshift(newDev);
      selectedAdminDeviceIndex = 0;
      saveCMSState();
      renderAllCMSContent();
      renderAdminDevicesTab(document.getElementById('admin-tab-content'));
      showToast('Nuevo producto creado. Edita sus campos y guarda.');
    }

    function duplicateAdminDevice(idx) {
      const orig = allCatalogDevices[idx];
      if (!orig) return;
      const copy = JSON.parse(JSON.stringify(orig));
      copy.id = orig.id + '-copy-' + Date.now();
      copy.title = orig.title + ' (Copia)';
      allCatalogDevices.splice(idx + 1, 0, copy);
      selectedAdminDeviceIndex = idx + 1;
      saveCMSState();
      renderAllCMSContent();
      renderAdminDevicesTab(document.getElementById('admin-tab-content'));
      showToast('Producto duplicado correctamente');
    }

    function deleteAdminDevice(idx) {
      if (allCatalogDevices.length <= 1) {
        showToast('Debe existir al menos 1 producto en el catálogo');
        return;
      }
      const removed = allCatalogDevices.splice(idx, 1)[0];
      selectedAdminDeviceIndex = Math.max(0, idx - 1);
      saveCMSState();
      renderAllCMSContent();
      renderAdminDevicesTab(document.getElementById('admin-tab-content'));
      showToast(`Producto "${removed.title}" eliminado`);
    }

    // ==========================================
    // TAB 2: GESTIÓN DE OFERTAS Y COMBOS
    // ==========================================
    function renderAdminOffersTab(container) {
      if (selectedAdminOfferIndex >= cmsData.offers.length) selectedAdminOfferIndex = 0;
      const off = cmsData.offers[selectedAdminOfferIndex];
      const oh = cmsData.offersHeader;

      container.innerHTML = `
        <div class="space-y-6">
          <!-- Encabezado de la Sección de Ofertas -->
          <div class="bg-white rounded-2xl border border-gray-200 p-4">
            <h4 class="text-xs font-extrabold uppercase text-primary mb-3">Textos del Encabezado de la Sección Ofertas</h4>
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label class="font-bold text-gray-700 block mb-1">Badge Superior</label>
                <input id="adm-oh-badge" type="text" value="${oh.badge.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
              </div>
              <div>
                <label class="font-bold text-gray-700 block mb-1">Título de Sección</label>
                <input id="adm-oh-title" type="text" value="${oh.title.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold">
              </div>
              <div>
                <label class="font-bold text-gray-700 block mb-1">Subtítulo</label>
                <input id="adm-oh-sub" type="text" value="${oh.subtitle.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
              </div>
              <div class="flex items-end gap-2">
                <div class="flex-1">
                  <label class="font-bold text-gray-700 block mb-1">Alerta de Stock</label>
                  <input id="adm-oh-stock" type="text" value="${oh.stockAlert.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
                </div>
                <button type="button" onclick="saveAdminOffersHeader()" class="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-primary text-white text-xs font-bold">Guardar</button>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <!-- Lista de Ofertas -->
            <div class="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-4 space-y-3">
              <div class="flex items-center justify-between">
                <h4 class="text-sm font-extrabold text-gray-900">Ofertas Activas (${cmsData.offers.length})</h4>
                <button type="button" onclick="createNewAdminOffer()" class="px-3 py-1.5 rounded-xl crimson-btn text-white text-xs font-bold flex items-center gap-1">
                  <span class="material-symbols-outlined text-sm">add</span> Nueva Oferta
                </button>
              </div>
              <div class="space-y-2 max-h-96 overflow-y-auto">
                ${cmsData.offers.map((item, idx) => `
                  <div onclick="selectedAdminOfferIndex=${idx}; renderAdminOffersTab(document.getElementById('admin-tab-content'))" class="p-3 rounded-xl border ${idx === selectedAdminOfferIndex ? 'border-primary bg-red-50/60' : 'border-gray-200 hover:bg-gray-50'} flex items-center gap-3 cursor-pointer">
                    <img src="${item.img}" class="w-12 h-12 rounded-lg object-cover bg-zinc-900 shrink-0">
                    <div class="min-w-0 flex-1">
                      <span class="text-[10px] font-extrabold text-white bg-red-600 px-2 py-0.5 rounded-full">${item.discountBadge}</span>
                      <h5 class="text-xs font-bold text-gray-900 truncate mt-1">${item.title}</h5>
                      <p class="text-xs font-extrabold text-primary">${formatCOP(item.price)} <span class="text-gray-400 line-through font-normal text-[10px]">${formatCOP(item.oldPrice)}</span></p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Editor de la Oferta Seleccionada -->
            <div class="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-5">
              ${off ? `
                <div class="flex items-center justify-between pb-3 mb-4 border-b border-gray-200">
                  <h4 class="text-sm font-extrabold text-gray-900">Editar Oferta #${selectedAdminOfferIndex + 1}</h4>
                  <button type="button" onclick="deleteAdminOffer(${selectedAdminOfferIndex})" class="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold flex items-center gap-1">
                    <span class="material-symbols-outlined text-sm">delete</span> Eliminar Oferta
                  </button>
                </div>

                <div class="space-y-3 text-xs">
                  <div>
                    <label class="font-bold text-gray-700 block mb-1">Título del Combo / Oferta *</label>
                    <input id="adm-off-title" type="text" value="${off.title.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold">
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label class="font-bold text-gray-700 block mb-1">Badge Descuento (ej. -20% OFF)</label>
                      <input id="adm-off-badge" type="text" value="${off.discountBadge.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold text-red-600">
                    </div>
                    <div>
                      <label class="font-bold text-gray-700 block mb-1">Etiqueta Superior</label>
                      <input id="adm-off-tag" type="text" value="${off.topTag.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
                    </div>
                    <div>
                      <label class="font-bold text-gray-700 block mb-1">Texto Unidades Restantes</label>
                      <input id="adm-off-stock" type="text" value="${off.stockLeftText.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
                    </div>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label class="font-bold text-gray-700 block mb-1">Precio Oferta (COP) *</label>
                      <input id="adm-off-price" type="number" step="1000" value="${off.price}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-extrabold text-primary">
                    </div>
                    <div>
                      <label class="font-bold text-gray-700 block mb-1">Precio Anterior Tachado (COP)</label>
                      <input id="adm-off-oldprice" type="number" step="1000" value="${off.oldPrice}" class="w-full px-3 py-2 rounded-xl border border-gray-300 text-gray-500">
                    </div>
                    <div>
                      <label class="font-bold text-gray-700 block mb-1">% Barra de Demanda (1-100)</label>
                      <input id="adm-off-prog" type="number" min="5" max="100" value="${off.progressPercent || 80}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
                    </div>
                  </div>

                  <div class="p-3 rounded-2xl bg-gray-50 border border-gray-200 flex items-center gap-3">
                    <img id="adm-off-img-prev" src="${off.img}" class="w-20 h-20 rounded-xl object-cover bg-zinc-900 shrink-0">
                    <div class="flex-1 space-y-1.5">
                      <label class="font-bold text-gray-700 block">Imagen de la Oferta (URL o Subir de tu PC)</label>
                      <input id="adm-off-img" type="text" value="${off.img}" oninput="document.getElementById('adm-off-img-prev').src=this.value" class="w-full px-3 py-1.5 rounded-xl border border-gray-300 bg-white">
                      <label class="px-3 py-1 rounded-lg bg-zinc-900 hover:bg-primary text-white text-[11px] font-bold cursor-pointer inline-flex items-center gap-1">
                        <span class="material-symbols-outlined text-sm">upload_file</span> Subir Imagen desde PC
                        <input type="file" accept="image/*" class="hidden" onchange="handleAdminImageUpload(this, 'adm-off-img', 'adm-off-img-prev')">
                      </label>
                    </div>
                  </div>

                  <div>
                    <label class="font-bold text-gray-700 block mb-1">Descripción de la Oferta</label>
                    <textarea id="adm-off-desc" rows="2" class="w-full px-3 py-2 rounded-xl border border-gray-300">${off.desc}</textarea>
                  </div>

                  <div class="pt-2 flex justify-end">
                    <button type="button" onclick="saveAdminOfferItem(${selectedAdminOfferIndex})" class="px-6 py-2.5 rounded-full crimson-btn text-white text-xs font-extrabold uppercase tracking-wider shadow-md flex items-center gap-1.5">
                      <span class="material-symbols-outlined text-base">save</span> Guardar Oferta
                    </button>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }

    function saveAdminOffersHeader() {
      cmsData.offersHeader.badge = document.getElementById('adm-oh-badge').value;
      cmsData.offersHeader.title = document.getElementById('adm-oh-title').value;
      cmsData.offersHeader.subtitle = document.getElementById('adm-oh-sub').value;
      cmsData.offersHeader.stockAlert = document.getElementById('adm-oh-stock').value;
      saveCMSState();
      renderCMSOffers();
      showToast('Encabezado de ofertas actualizado');
    }

    function saveAdminOfferItem(idx) {
      const off = cmsData.offers[idx];
      if (!off) return;
      off.title = document.getElementById('adm-off-title').value;
      off.discountBadge = document.getElementById('adm-off-badge').value;
      off.topTag = document.getElementById('adm-off-tag').value;
      off.stockLeftText = document.getElementById('adm-off-stock').value;
      off.price = parseInt(document.getElementById('adm-off-price').value, 10) || 0;
      off.oldPrice = parseInt(document.getElementById('adm-off-oldprice').value, 10) || 0;
      off.progressPercent = parseInt(document.getElementById('adm-off-prog').value, 10) || 80;
      off.img = document.getElementById('adm-off-img').value;
      off.desc = document.getElementById('adm-off-desc').value;
      saveCMSState();
      renderCMSOffers();
      renderAdminOffersTab(document.getElementById('admin-tab-content'));
      showToast('¡Oferta guardada y actualizada en la tienda!');
    }

    function createNewAdminOffer() {
      cmsData.offers.unshift({
        id: 'offer-' + Date.now(),
        discountBadge: '-20% OFF',
        topTag: 'Nueva Promoción Especial',
        title: 'Nuevo Combo Apple en Oferta',
        desc: 'Descripción de la promoción especial con retiro en tienda o envío coordinado por WhatsApp.',
        price: 2999000,
        oldPrice: 3699000,
        progressPercent: 85,
        stockLeftText: 'Quedan 5 unidades',
        img: IMG_IPHONE_PRO
      });
      selectedAdminOfferIndex = 0;
      saveCMSState();
      renderAllCMSContent();
      renderAdminOffersTab(document.getElementById('admin-tab-content'));
      showToast('Nueva oferta creada');
    }

    function deleteAdminOffer(idx) {
      if (cmsData.offers.length <= 1) {
        showToast('Debe haber al menos 1 oferta activa');
        return;
      }
      cmsData.offers.splice(idx, 1);
      selectedAdminOfferIndex = Math.max(0, idx - 1);
      saveCMSState();
      renderAllCMSContent();
      renderAdminOffersTab(document.getElementById('admin-tab-content'));
      showToast('Oferta eliminada');
    }

    // ==========================================
    // TAB 3: GESTIÓN DE ACCESORIOS
    // ==========================================
    function renderAdminAccessoriesTab(container) {
      if (selectedAdminAccessoryIndex >= cmsData.accessories.length) selectedAdminAccessoryIndex = 0;
      const acc = cmsData.accessories[selectedAdminAccessoryIndex];

      container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-5 bg-white rounded-2xl border border-gray-200 p-4 flex flex-col h-[65vh]">
            <div class="flex items-center justify-between mb-3">
              <h4 class="text-sm font-extrabold text-gray-900">Accesorios (${cmsData.accessories.length})</h4>
              <button type="button" onclick="createNewAdminAccessory()" class="px-3 py-1.5 rounded-xl crimson-btn text-white text-xs font-bold flex items-center gap-1">
                <span class="material-symbols-outlined text-sm">add</span> Nuevo Accesorio
              </button>
            </div>
            <div class="flex-1 overflow-y-auto space-y-2 pr-1">
              ${cmsData.accessories.map((item, idx) => `
                <div onclick="selectedAdminAccessoryIndex=${idx}; renderAdminAccessoriesTab(document.getElementById('admin-tab-content'))" class="p-2.5 rounded-xl border ${idx === selectedAdminAccessoryIndex ? 'border-primary bg-red-50/60' : 'border-gray-200 hover:bg-gray-50'} flex items-center gap-3 cursor-pointer">
                  <img src="${item.img}" class="w-11 h-11 rounded-lg object-cover bg-zinc-900 shrink-0">
                  <div class="min-w-0 flex-1">
                    <span class="text-[10px] font-bold uppercase text-primary">${item.category} • ${item.badge}</span>
                    <h5 class="text-xs font-bold text-gray-900 truncate">${item.title}</h5>
                    <p class="text-xs font-extrabold text-gray-700">${formatCOP(item.price)}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-5">
            ${acc ? `
              <div class="flex items-center justify-between pb-3 mb-4 border-b border-gray-200">
                <h4 class="text-sm font-extrabold text-gray-900">Editar Accesorio #${selectedAdminAccessoryIndex + 1}</h4>
                <button type="button" onclick="deleteAdminAccessory(${selectedAdminAccessoryIndex})" class="px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold flex items-center gap-1">
                  <span class="material-symbols-outlined text-sm">delete</span> Eliminar Accesorio
                </button>
              </div>
              <div class="space-y-4 text-xs">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="font-bold text-gray-700 block mb-1">Nombre del Accesorio *</label>
                    <input id="adm-acc-title" type="text" value="${acc.title.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold">
                  </div>
                  <div>
                    <label class="font-bold text-gray-700 block mb-1">Categoría de Accesorio *</label>
                    <select id="adm-acc-cat" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-semibold bg-white">
                      ${cmsData.accessoryCategories.map(c => `<option value="${c.id}" ${acc.category === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
                    </select>
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label class="font-bold text-gray-700 block mb-1">Precio (COP) *</label>
                    <input id="adm-acc-price" type="number" step="1000" value="${acc.price}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-extrabold text-primary">
                  </div>
                  <div>
                    <label class="font-bold text-gray-700 block mb-1">Etiqueta Superior (Badge)</label>
                    <input id="adm-acc-badge" type="text" value="${acc.badge.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
                  </div>
                </div>

                <div class="p-3 rounded-2xl bg-gray-50 border border-gray-200 flex items-center gap-3">
                  <img id="adm-acc-img-prev" src="${acc.img}" class="w-20 h-20 rounded-xl object-cover bg-zinc-900 shrink-0">
                  <div class="flex-1 space-y-1.5">
                    <label class="font-bold text-gray-700 block">Imagen del Accesorio (URL o Subir desde PC)</label>
                    <input id="adm-acc-img" type="text" value="${acc.img}" oninput="document.getElementById('adm-acc-img-prev').src=this.value" class="w-full px-3 py-1.5 rounded-xl border border-gray-300 bg-white">
                    <label class="px-3 py-1 rounded-lg bg-zinc-900 hover:bg-primary text-white text-[11px] font-bold cursor-pointer inline-flex items-center gap-1">
                      <span class="material-symbols-outlined text-sm">upload_file</span> Subir Foto desde PC
                      <input type="file" accept="image/*" class="hidden" onchange="handleAdminImageUpload(this, 'adm-acc-img', 'adm-acc-img-prev')">
                    </label>
                  </div>
                </div>

                <div>
                  <label class="font-bold text-gray-700 block mb-1">Descripción del Accesorio</label>
                  <textarea id="adm-acc-desc" rows="2" class="w-full px-3 py-2 rounded-xl border border-gray-300">${acc.desc}</textarea>
                </div>

                <div class="pt-2 flex justify-end">
                  <button type="button" onclick="saveAdminAccessoryItem(${selectedAdminAccessoryIndex})" class="px-6 py-2.5 rounded-full crimson-btn text-white text-xs font-extrabold uppercase tracking-wider shadow-md flex items-center gap-1.5">
                    <span class="material-symbols-outlined text-base">save</span> Guardar Accesorio
                  </button>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }

    function saveAdminAccessoryItem(idx) {
      const acc = cmsData.accessories[idx];
      if (!acc) return;
      acc.title = document.getElementById('adm-acc-title').value;
      acc.category = document.getElementById('adm-acc-cat').value;
      acc.price = parseInt(document.getElementById('adm-acc-price').value, 10) || 0;
      acc.badge = document.getElementById('adm-acc-badge').value;
      acc.img = document.getElementById('adm-acc-img').value;
      acc.desc = document.getElementById('adm-acc-desc').value;
      saveCMSState();
      renderCMSAccessories(currentAccCategoryFilter);
      renderAdminAccessoriesTab(document.getElementById('admin-tab-content'));
      showToast('¡Accesorio actualizado correctamente!');
    }

    function createNewAdminAccessory() {
      cmsData.accessories.unshift({
        id: 'acc-' + Date.now(),
        category: 'magsafe',
        badge: 'Nuevo Accesorio',
        badgeColor: 'bg-red-600/90',
        title: 'Nuevo Accesorio Original',
        desc: 'Descripción del accesorio original con garantía.',
        price: 199000,
        img: IMG_AIRPODS
      });
      selectedAdminAccessoryIndex = 0;
      saveCMSState();
      renderCMSAccessories(currentAccCategoryFilter);
      renderAdminAccessoriesTab(document.getElementById('admin-tab-content'));
      showToast('Nuevo accesorio añadido');
    }

    function deleteAdminAccessory(idx) {
      if (cmsData.accessories.length <= 1) return;
      cmsData.accessories.splice(idx, 1);
      selectedAdminAccessoryIndex = Math.max(0, idx - 1);
      saveCMSState();
      renderCMSAccessories(currentAccCategoryFilter);
      renderAdminAccessoriesTab(document.getElementById('admin-tab-content'));
      showToast('Accesorio eliminado');
    }

    // ==========================================
    // TAB 4: GESTIÓN DE CATEGORÍAS
    // ==========================================
    function renderAdminCategoriesTab(container) {
      container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
          <!-- Categorías de Dispositivos -->
          <div class="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-extrabold text-gray-900">Categorías Principales de Productos</h4>
                <p class="text-[11px] text-gray-500">Se muestran en las pestañas del catálogo y en la barra rápida superior.</p>
              </div>
              <button type="button" onclick="addDeviceCategory()" class="px-3 py-1.5 rounded-xl crimson-btn text-white font-bold flex items-center gap-1">
                <span class="material-symbols-outlined text-sm">add</span> Añadir Categoría
              </button>
            </div>

            <div class="space-y-3">
              ${cmsData.deviceCategories.map((cat, idx) => `
                <div class="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <div>
                      <label class="text-[10px] font-bold text-gray-500 uppercase">ID / Slug</label>
                      <input id="adm-dcat-id-${idx}" type="text" value="${cat.id}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-mono">
                    </div>
                    <div class="sm:col-span-2">
                      <label class="text-[10px] font-bold text-gray-500 uppercase">Nombre en Pestaña del Catálogo</label>
                      <input id="adm-dcat-name-${idx}" type="text" value="${cat.name.replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-bold">
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 items-end">
                    <div>
                      <label class="text-[10px] font-bold text-gray-500 uppercase">Nombre Corto</label>
                      <input id="adm-dcat-short-${idx}" type="text" value="${(cat.shortName || cat.name).replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white">
                    </div>
                    <div>
                      <label class="text-[10px] font-bold text-gray-500 uppercase">Subtítulo Barra Rápida</label>
                      <input id="adm-dcat-sub-${idx}" type="text" value="${(cat.subtitle || '').replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white">
                    </div>
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="saveDeviceCategory(${idx})" class="flex-1 py-1.5 px-3 rounded-lg bg-zinc-900 hover:bg-primary text-white font-bold">Guardar</button>
                      <button type="button" onclick="deleteDeviceCategory(${idx})" class="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white">
                        <span class="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Categorías de Accesorios -->
          <div class="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <h4 class="text-sm font-extrabold text-gray-900">Categorías de Accesorios</h4>
                <p class="text-[11px] text-gray-500">Filtros interactivos en la sección de Accesorios Originales.</p>
              </div>
              <button type="button" onclick="addAccessoryCategory()" class="px-3 py-1.5 rounded-xl crimson-btn text-white font-bold flex items-center gap-1">
                <span class="material-symbols-outlined text-sm">add</span> Añadir Filtro
              </button>
            </div>

            <div class="space-y-2.5">
              ${cmsData.accessoryCategories.map((cat, idx) => `
                <div class="p-3 rounded-xl bg-gray-50 border border-gray-200 flex items-center gap-2">
                  <input id="adm-acat-id-${idx}" type="text" value="${cat.id}" class="w-28 px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-mono" placeholder="slug">
                  <input id="adm-acat-name-${idx}" type="text" value="${cat.name.replace(/"/g, '&quot;')}" class="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-bold" placeholder="Nombre visible">
                  <button type="button" onclick="saveAccessoryCategory(${idx})" class="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-primary text-white font-bold">Guardar</button>
                  <button type="button" onclick="deleteAccessoryCategory(${idx})" class="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white">
                    <span class="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function saveDeviceCategory(idx) {
      const cat = cmsData.deviceCategories[idx];
      if (!cat) return;
      cat.id = document.getElementById(`adm-dcat-id-${idx}`).value.trim().toLowerCase();
      cat.name = document.getElementById(`adm-dcat-name-${idx}`).value.trim();
      cat.shortName = document.getElementById(`adm-dcat-short-${idx}`).value.trim();
      cat.subtitle = document.getElementById(`adm-dcat-sub-${idx}`).value.trim();
      saveCMSState();
      renderAllCMSContent();
      showToast('Categoría actualizada');
    }

    function addDeviceCategory() {
      cmsData.deviceCategories.push({
        id: 'nueva-cat-' + (cmsData.deviceCategories.length + 1),
        name: 'Nueva Categoría Apple',
        shortName: 'Nueva Cat',
        subtitle: 'Explorar línea',
        icon: 'devices_other'
      });
      saveCMSState();
      renderAllCMSContent();
      renderAdminCategoriesTab(document.getElementById('admin-tab-content'));
    }

    function deleteDeviceCategory(idx) {
      if (cmsData.deviceCategories.length <= 1) return;
      cmsData.deviceCategories.splice(idx, 1);
      saveCMSState();
      renderAllCMSContent();
      renderAdminCategoriesTab(document.getElementById('admin-tab-content'));
    }

    function saveAccessoryCategory(idx) {
      const cat = cmsData.accessoryCategories[idx];
      if (!cat) return;
      cat.id = document.getElementById(`adm-acat-id-${idx}`).value.trim().toLowerCase();
      cat.name = document.getElementById(`adm-acat-name-${idx}`).value.trim();
      saveCMSState();
      renderAllCMSContent();
      showToast('Categoría de accesorio actualizada');
    }

    function addAccessoryCategory() {
      cmsData.accessoryCategories.push({
        id: 'acc-cat-' + (cmsData.accessoryCategories.length + 1),
        name: 'Nueva Categoría'
      });
      saveCMSState();
      renderAllCMSContent();
      renderAdminCategoriesTab(document.getElementById('admin-tab-content'));
    }

    function deleteAccessoryCategory(idx) {
      if (cmsData.accessoryCategories.length <= 1) return;
      cmsData.accessoryCategories.splice(idx, 1);
      saveCMSState();
      renderAllCMSContent();
      renderAdminCategoriesTab(document.getElementById('admin-tab-content'));
    }

    // ==========================================
    // TAB 5: PUBLICIDAD HERO (4 BANNERS MOVIBLES CON IMAGEN O VIDEO CORTO) & BENTO ECOSISTEMA
    // ==========================================
    function renderAdminHeroTab(container) {
      const h = cmsData.hero;
      if (!Array.isArray(cmsData.heroSlides) || cmsData.heroSlides.length === 0) {
        cmsData.heroSlides = JSON.parse(JSON.stringify(defaultCMSData.heroSlides));
      }

      container.innerHTML = `
        <div class="space-y-6 text-xs">
          <!-- Publicidad Principal Hero (Textos Superiores) -->
          <div class="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
            <div class="flex items-center justify-between border-b border-gray-200 pb-3">
              <div>
                <h4 class="text-sm font-extrabold text-gray-900">Encabezado Principal de Inicio (Hero) y Barra Superior</h4>
                <p class="text-[11px] text-gray-500">Modifica el titular principal anunciado al abrir la página.</p>
              </div>
              <button type="button" onclick="saveAdminHeroConfig()" class="px-5 py-2.5 rounded-full crimson-btn text-white font-extrabold uppercase tracking-wider shadow-md flex items-center gap-1.5">
                <span class="material-symbols-outlined text-sm">save</span> Guardar Textos Hero
              </button>
            </div>

            <div>
              <label class="font-bold text-gray-700 block mb-1">Texto Barra Roja Superior (Topbar)</label>
              <input id="adm-hero-topbar" type="text" value="${cmsData.topbarText.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-semibold">
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label class="font-bold text-gray-700 block mb-1">Badge Autorizado</label>
                <input id="adm-hero-auth" type="text" value="${h.authBadge.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
              </div>
              <div>
                <label class="font-bold text-gray-700 block mb-1">Badge Clientes Satisfechos</label>
                <input id="adm-hero-clients" type="text" value="${h.clientsBadge.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 text-emerald-700 font-bold">
              </div>
              <div>
                <label class="font-bold text-gray-700 block mb-1">Badge Calificación</label>
                <input id="adm-hero-rating" type="text" value="${h.ratingBadge.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="font-bold text-gray-700 block mb-1">Título Gigante Principal (ej. iPhone 18 Pro)</label>
                <input id="adm-hero-title1" type="text" value="${h.titleMain.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-extrabold text-base">
              </div>
              <div>
                <label class="font-bold text-gray-700 block mb-1">Subtítulo con Gradiente Rojo</label>
                <input id="adm-hero-title2" type="text" value="${h.titleGradient.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold text-primary">
              </div>
            </div>

            <div>
              <label class="font-bold text-gray-700 block mb-1">Párrafo Descriptivo Principal</label>
              <textarea id="adm-hero-desc" rows="2" class="w-full px-3 py-2 rounded-xl border border-gray-300">${h.description}</textarea>
            </div>
          </div>

          <!-- 4 Banners Movibles del Carrusel Hero (Imagen o Video Corto) -->
          <div class="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200 pb-3">
              <div>
                <h4 class="text-sm font-extrabold text-gray-900">Carrusel de 4 Banners Principales Movibles (Imágenes o Videos Cortos)</h4>
                <p class="text-[11px] text-gray-500">Configura hasta 4 banners deslizables. Puedes pegar URL de imagen/video (.mp4/.webm) o subir archivos desde tu PC.</p>
              </div>
              <span class="px-3 py-1 rounded-full bg-red-50 text-primary border border-red-200 font-extrabold text-[11px]">4 Slides Activos</span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${cmsData.heroSlides.map((sl, idx) => `
                <div class="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5">
                  <div class="flex items-center justify-between">
                    <span class="font-extrabold text-primary uppercase flex items-center gap-1">
                      <span class="material-symbols-outlined text-sm">view_carousel</span> Banner Slide #${idx + 1}
                    </span>
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="goToHeroSlide(${idx}); showToast('Previsualizando Banner #${idx + 1} en la página')" class="px-2.5 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold text-[10px]">Ver Slide</button>
                      <button type="button" onclick="saveAdminHeroSlide(${idx})" class="px-3 py-1 rounded-lg crimson-btn text-white font-bold">Guardar Banner #${idx + 1}</button>
                    </div>
                  </div>

                  <div class="grid grid-cols-2 gap-2">
                    <div>
                      <label class="text-[10px] font-bold text-gray-500 block">Tipo de Multimedia</label>
                      <select id="adm-slide-type-${idx}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-bold">
                        <option value="image" ${sl.mediaType !== 'video' ? 'selected' : ''}>🖼️ Imagen / Foto</option>
                        <option value="video" ${sl.mediaType === 'video' ? 'selected' : ''}>🎬 Video Corto (MP4/WebM)</option>
                      </select>
                    </div>
                    <div>
                      <label class="text-[10px] font-bold text-gray-500 block">Etiqueta Superior Roja</label>
                      <input id="adm-slide-badge-${idx}" type="text" value="${(sl.badge || '').replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white">
                    </div>
                  </div>

                  <div>
                    <label class="text-[10px] font-bold text-gray-500 block">Título Principal del Banner</label>
                    <input id="adm-slide-title-${idx}" type="text" value="${(sl.title || '').replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-extrabold">
                  </div>

                  <div>
                    <label class="text-[10px] font-bold text-gray-500 block">Subtítulo / Oferta del Banner</label>
                    <input id="adm-slide-sub-${idx}" type="text" value="${(sl.subtitle || '').replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white">
                  </div>

                  <div class="grid grid-cols-2 gap-2">
                    <div>
                      <label class="text-[10px] font-bold text-gray-500 block">Texto Botón 1</label>
                      <input id="adm-slide-btn1-${idx}" type="text" value="${(sl.btn1Text || '').replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white">
                    </div>
                    <div>
                      <label class="text-[10px] font-bold text-gray-500 block">Categoría Destino Botón 2</label>
                      <select id="adm-slide-cat-${idx}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-semibold">
                        ${cmsData.deviceCategories.map(c => `<option value="${c.id}" ${sl.categoryTarget === c.id ? 'selected' : ''}>${c.shortName || c.name}</option>`).join('')}
                      </select>
                    </div>
                  </div>

                  <div class="space-y-1.5 pt-1">
                    <label class="text-[10px] font-bold text-gray-600 block">URL de Imagen o Video Corto (.mp4 / .webm) o Subir Archivo</label>
                    <div class="flex items-center gap-2">
                      <input id="adm-slide-url-${idx}" type="text" value="${sl.mediaUrl || ''}" placeholder="https://... (.jpg, .png, .mp4)" class="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white">
                      <label class="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-primary text-white cursor-pointer font-bold shrink-0 flex items-center gap-1">
                        <span class="material-symbols-outlined text-xs">upload_file</span> Subir Img/Video
                        <input type="file" accept="image/*,video/mp4,video/webm,video/ogg" class="hidden" onchange="handleAdminHeroMediaUpload(this, ${idx})">
                      </label>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Tarjetas Bento del Ecosistema -->
          <div class="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
            <h4 class="text-sm font-extrabold text-gray-900">Tarjetas Destacadas del Ecosistema (Bento Grid)</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${cmsData.bentoCards.map((card, idx) => `
                <div class="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2.5">
                  <div class="flex items-center justify-between">
                    <span class="font-extrabold text-primary uppercase">Tarjeta Bento #${idx + 1}</span>
                    <button type="button" onclick="saveAdminBentoCard(${idx})" class="px-3 py-1 rounded-lg bg-zinc-900 hover:bg-primary text-white font-bold">Guardar Tarjeta</button>
                  </div>
                  <div class="grid grid-cols-2 gap-2">
                    <div>
                      <label class="text-[10px] font-bold text-gray-500">Etiqueta Superior</label>
                      <input id="adm-bento-badge-${idx}" type="text" value="${card.badge.replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white">
                    </div>
                    <div>
                      <label class="text-[10px] font-bold text-gray-500">Precio Visible</label>
                      <input id="adm-bento-price-${idx}" type="text" value="${card.priceText.replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-bold">
                    </div>
                  </div>
                  <div>
                    <label class="text-[10px] font-bold text-gray-500">Título</label>
                    <input id="adm-bento-title-${idx}" type="text" value="${card.title.replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-bold">
                  </div>
                  <div>
                    <label class="text-[10px] font-bold text-gray-500">Descripción</label>
                    <textarea id="adm-bento-desc-${idx}" rows="2" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white">${card.desc}</textarea>
                  </div>
                  <div class="flex items-center gap-2">
                    <img id="adm-bento-prev-${idx}" src="${card.img}" class="w-12 h-12 rounded-lg object-cover bg-zinc-900 shrink-0">
                    <input id="adm-bento-img-${idx}" type="text" value="${card.img}" oninput="document.getElementById('adm-bento-prev-${idx}').src=this.value" class="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white">
                    <label class="px-2.5 py-1.5 rounded-lg bg-zinc-900 text-white cursor-pointer font-bold shrink-0">
                      Subir
                      <input type="file" accept="image/*" class="hidden" onchange="handleAdminImageUpload(this, 'adm-bento-img-${idx}', 'adm-bento-prev-${idx}')">
                    </label>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function saveAdminHeroConfig() {
      cmsData.topbarText = document.getElementById('adm-hero-topbar').value;
      const h = cmsData.hero;
      h.authBadge = document.getElementById('adm-hero-auth').value;
      h.clientsBadge = document.getElementById('adm-hero-clients').value;
      h.ratingBadge = document.getElementById('adm-hero-rating').value;
      h.titleMain = document.getElementById('adm-hero-title1').value;
      h.titleGradient = document.getElementById('adm-hero-title2').value;
      h.description = document.getElementById('adm-hero-desc').value;

      saveCMSState();
      renderCMSHeroAndTopbar();
      showToast('¡Textos principales del Hero actualizados!');
    }

    function saveAdminHeroSlide(idx) {
      const sl = cmsData.heroSlides[idx];
      if (!sl) return;
      sl.mediaType = document.getElementById(`adm-slide-type-${idx}`).value;
      sl.badge = document.getElementById(`adm-slide-badge-${idx}`).value;
      sl.title = document.getElementById(`adm-slide-title-${idx}`).value;
      sl.subtitle = document.getElementById(`adm-slide-sub-${idx}`).value;
      sl.btn1Text = document.getElementById(`adm-slide-btn1-${idx}`).value;
      sl.categoryTarget = document.getElementById(`adm-slide-cat-${idx}`).value;
      sl.mediaUrl = document.getElementById(`adm-slide-url-${idx}`).value;

      currentHeroSlideIndex = idx;
      saveCMSState();
      renderCMSHeroAndTopbar();
      showToast(`¡Banner #${idx + 1} guardado y actualizado en el carrusel!`);
    }

    function saveAdminBentoCard(idx) {
      const card = cmsData.bentoCards[idx];
      if (!card) return;
      card.badge = document.getElementById(`adm-bento-badge-${idx}`).value;
      card.priceText = document.getElementById(`adm-bento-price-${idx}`).value;
      card.title = document.getElementById(`adm-bento-title-${idx}`).value;
      card.desc = document.getElementById(`adm-bento-desc-${idx}`).value;
      card.img = document.getElementById(`adm-bento-img-${idx}`).value;
      saveCMSState();
      renderCMSHeroAndTopbar();
      showToast(`Tarjeta Bento #${idx + 1} actualizada`);
    }

    // ==========================================
    // TAB 6: PLAN CANJE, WHATSAPP Y TIENDAS FÍSICAS
    // ==========================================
    function renderAdminCanjeTab(container) {
      const c = cmsData.canjeConfig;
      container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
          <!-- Configuración Plan Canje -->
          <div class="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="text-sm font-extrabold text-gray-900">Cotizador Plan Canje & WhatsApp Oficial</h4>
              <button type="button" onclick="saveAdminCanjeTexts()" class="px-4 py-2 rounded-xl crimson-btn text-white font-bold">Guardar Textos</button>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="font-bold text-gray-700 block mb-1">Número WhatsApp (con indicativo 57)</label>
                <input id="adm-wa-num" type="text" value="${cmsData.whatsappNumber}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-mono font-bold text-emerald-700">
              </div>
              <div>
                <label class="font-bold text-gray-700 block mb-1">Monto Máximo Destacado</label>
                <input id="adm-canje-max" type="text" value="${c.maxText.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold text-primary">
              </div>
            </div>

            <div>
              <label class="font-bold text-gray-700 block mb-1">Descripción de Plan Canje</label>
              <textarea id="adm-canje-desc" rows="2" class="w-full px-3 py-2 rounded-xl border border-gray-300">${c.desc}</textarea>
            </div>

            <div class="pt-3 border-t border-gray-200 space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-extrabold text-gray-900">Equipos Recibidos y Valor Base Máximo (COP)</span>
                <button type="button" onclick="addCanjeDeviceOption()" class="px-2.5 py-1 rounded-lg bg-zinc-900 text-white font-bold">+ Agregar Equipo</button>
              </div>
              <div class="max-h-64 overflow-y-auto space-y-2 pr-1">
                ${c.devices.map((dev, idx) => `
                  <div class="flex items-center gap-2">
                    <input id="adm-cdev-name-${idx}" type="text" value="${dev.name.replace(/"/g, '&quot;')}" class="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-300">
                    <input id="adm-cdev-val-${idx}" type="number" step="50000" value="${dev.value}" class="w-32 px-2.5 py-1.5 rounded-lg border border-gray-300 font-bold text-primary">
                    <button type="button" onclick="saveCanjeDeviceOption(${idx})" class="px-2.5 py-1.5 rounded-lg bg-zinc-900 text-white font-bold">OK</button>
                    <button type="button" onclick="deleteCanjeDeviceOption(${idx})" class="p-1.5 rounded-lg bg-red-50 text-red-600">
                      <span class="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Tiendas Físicas -->
          <div class="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
            <div class="flex items-center justify-between">
              <h4 class="text-sm font-extrabold text-gray-900">Tiendas Físicas Oficiales (${cmsData.stores.length})</h4>
              <button type="button" onclick="addAdminStore()" class="px-3 py-1.5 rounded-xl crimson-btn text-white font-bold">+ Añadir Sede</button>
            </div>
            <div class="space-y-3 max-h-[52vh] overflow-y-auto pr-1">
              ${cmsData.stores.map((st, idx) => `
                <div class="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
                  <div class="grid grid-cols-2 gap-2">
                    <input id="adm-st-city-${idx}" type="text" value="${st.city.replace(/"/g, '&quot;')}" class="px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-bold" placeholder="Ciudad">
                    <input id="adm-st-badge-${idx}" type="text" value="${st.badge.replace(/"/g, '&quot;')}" class="px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white text-primary font-semibold" placeholder="Especialidad">
                  </div>
                  <input id="adm-st-addr-${idx}" type="text" value="${st.address.replace(/"/g, '&quot;')}" class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white" placeholder="Dirección / Centro Comercial">
                  <div class="grid grid-cols-2 gap-2">
                    <input id="adm-st-hours-${idx}" type="text" value="${st.hours.replace(/"/g, '&quot;')}" class="px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white" placeholder="Horarios">
                    <div class="flex items-center gap-1.5">
                      <input id="adm-st-phone-${idx}" type="text" value="${st.phone.replace(/"/g, '&quot;')}" class="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white font-bold" placeholder="Teléfono">
                      <button type="button" onclick="saveAdminStore(${idx})" class="px-3 py-1.5 rounded-lg bg-zinc-900 text-white font-bold">Guardar</button>
                      <button type="button" onclick="deleteAdminStore(${idx})" class="p-1.5 rounded-lg bg-red-50 text-red-600">
                        <span class="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    function saveAdminCanjeTexts() {
      cmsData.whatsappNumber = document.getElementById('adm-wa-num').value.trim() || OFFICIAL_WA_NUMBER;
      cmsData.canjeConfig.version = RETOMA_LIST_VERSION;
      cmsData.canjeConfig.maxText = document.getElementById('adm-canje-max').value;
      cmsData.canjeConfig.desc = document.getElementById('adm-canje-desc').value;
      saveCMSState();
      renderCMSCanjeAndStores();
      showToast('Configuración de Plan Canje y WhatsApp guardada');
    }

    function saveCanjeDeviceOption(idx) {
      const item = cmsData.canjeConfig.devices[idx];
      if (!item) return;
      cmsData.canjeConfig.version = RETOMA_LIST_VERSION;
      item.name = document.getElementById(`adm-cdev-name-${idx}`).value;
      item.value = parseInt(document.getElementById(`adm-cdev-val-${idx}`).value, 10) || 1000000;
      saveCMSState();
      renderCMSCanjeAndStores();
      showToast('Valor de equipo en Plan Canje actualizado');
    }

    function addCanjeDeviceOption() {
      cmsData.canjeConfig.version = RETOMA_LIST_VERSION;
      cmsData.canjeConfig.devices.unshift({
        name: 'Nuevo Modelo Apple para Canje',
        value: 2500000
      });
      saveCMSState();
      renderCMSCanjeAndStores();
      renderAdminCanjeTab(document.getElementById('admin-tab-content'));
    }

    function deleteCanjeDeviceOption(idx) {
      if (cmsData.canjeConfig.devices.length <= 1) return;
      cmsData.canjeConfig.version = RETOMA_LIST_VERSION;
      cmsData.canjeConfig.devices.splice(idx, 1);
      saveCMSState();
      renderCMSCanjeAndStores();
      renderAdminCanjeTab(document.getElementById('admin-tab-content'));
    }

    function saveAdminStore(idx) {
      const st = cmsData.stores[idx];
      if (!st) return;
      st.city = document.getElementById(`adm-st-city-${idx}`).value;
      st.badge = document.getElementById(`adm-st-badge-${idx}`).value;
      st.address = document.getElementById(`adm-st-addr-${idx}`).value;
      st.hours = document.getElementById(`adm-st-hours-${idx}`).value;
      st.phone = document.getElementById(`adm-st-phone-${idx}`).value;
      saveCMSState();
      renderCMSCanjeAndStores();
      showToast(`Tienda ${st.city} actualizada`);
    }

    function addAdminStore() {
      cmsData.stores.push({
        id: 'store-' + Date.now(),
        city: 'Nueva Ciudad',
        badge: 'Tienda Oficial RedCover',
        address: 'Centro Comercial Principal • Local 101',
        hours: 'Lun - Sáb: 10:00 AM - 8:00 PM',
        phone: '(601) 000-0000'
      });
      saveCMSState();
      renderCMSCanjeAndStores();
      renderAdminCanjeTab(document.getElementById('admin-tab-content'));
    }

    function deleteAdminStore(idx) {
      if (cmsData.stores.length <= 1) return;
      cmsData.stores.splice(idx, 1);
      saveCMSState();
      renderCMSCanjeAndStores();
      renderAdminCanjeTab(document.getElementById('admin-tab-content'));
    }

    // ==========================================
    // EXPORTAR / IMPORTAR / RESTAURAR FÁBRICA
    // ==========================================
    function exportAllStoreData() {
      const payload = {
        exportedAt: new Date().toISOString(),
        devices: allCatalogDevices,
        cmsData: cmsData
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'redcover-colombia-catalogo-completo.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Copia de seguridad JSON descargada');
    }

    function importAllStoreData(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        try {
          const data = JSON.parse(e.target.result);
          if (data.devices && Array.isArray(data.devices)) allCatalogDevices = data.devices;
          if (data.cmsData) cmsData = data.cmsData;
          saveCMSState();
          renderAllCMSContent();
          switchAdminTab(currentAdminTab);
          showToast('¡Datos importados y aplicados con éxito!');
        } catch (err) {
          showToast('Archivo JSON inválido');
        }
      };
      reader.readAsText(file);
    }

    
    // ==========================================
    // TAB 7: CONFIGURACIÓN DIRECTA DE IPHONE-16-PRO.HTML
    // ==========================================
    function renderAdminIphone16ProTab(container) {
      if (!cmsData.iphone16proConfig) {
        cmsData.iphone16proConfig = {
          title: "Configurador Oficial RedCover",
          subtitle: "Configura tu dispositivo original Apple o Samsung con garantía oficial de 1 año y factura legal en RedCover Colombia.",
          stickyBadge: "Garantía RedCover",
          heroStockPill: "En Stock Colombia",
          heroBadgeText: "Apple Intelligence Ready",
          guaranteeText: "RedCover Colombia • Equipos Originales y Factura legal DIAN",
          stockLocation: "San Andresito de la 38 C.C. Caribe (Locales 136 y 197)",
          installmentText: "Garantía RedCover • Factura Legal",
          tradeInTitle: "Plan Canje RedCover: Recibe hasta $3.200.000",
          baseDeviceId: "iphone-16-pro"
        };
      }
      const cfg = cmsData.iphone16proConfig;
      let targetId = (!adminTargetManuallySelected && typeof currentDevice !== 'undefined' && currentDevice && currentDevice.id)
        ? currentDevice.id
        : (cfg.baseDeviceId || 'iphone-16-pro');
      cfg.baseDeviceId = targetId;
      let dev = allCatalogDevices.find(d => d.id === targetId);
      if (!dev) {
        dev = allCatalogDevices.find(d => d.id === 'iphone-16-pro') || allCatalogDevices[0];
        targetId = dev.id;
        cfg.baseDeviceId = dev.id;
      }
      const devColors = getDeviceColorOptions(dev);

      container.innerHTML = `
        <div class="space-y-6 max-w-5xl mx-auto">
          <!-- Banner Superior Informativo -->
          <div class="bg-gradient-to-r from-zinc-900 via-neutral-900 to-zinc-900 text-white p-5 rounded-2xl border border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-lg">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span class="text-xs font-mono font-bold text-red-400 uppercase tracking-wider">Editor Universal de Producto</span>
              </div>
              <h4 class="text-lg font-black tracking-tight">Página iPhone 16 Pro &amp; Configurador (<code class="text-xs text-red-300 font-mono">configuracion.html</code>)</h4>
              <p class="text-xs text-zinc-400">Modifica precios, colores de titanio, fotos, variantes de memoria, textos de stock y garantía. Todos los cambios se sincronizan en vivo.</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <a href="configuracion.html?id=${dev.id}" target="_blank" class="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold flex items-center gap-1.5 border border-zinc-700 transition-all">
                <span class="material-symbols-outlined text-sm">open_in_new</span> Ver Página
              </a>
              <button type="button" onclick="saveAdminIphone16ProChanges()" class="px-5 py-2.5 rounded-xl crimson-btn text-white text-xs font-bold flex items-center gap-1.5 shadow-md">
                <span class="material-symbols-outlined text-sm">save</span> Guardar Cambios
              </button>
            </div>
          </div>

          <!-- Selector de Producto Activo -->
          <div class="bg-white p-4 rounded-2xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <span class="material-symbols-outlined text-primary text-xl">tune</span>
              <span class="text-xs font-bold text-gray-800">Producto a Configurar en la Página:</span>
            </div>
            <select id="adm-i16-target-device" onchange="changeIphone16ProTarget(this.value)" class="px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold bg-white text-gray-900 min-w-[280px]">
              ${allCatalogDevices.map(d => {
                const cTag = typeof getDeviceCondition === 'function' ? getDeviceCondition(d) : null;
                const cTxt = cTag === 'exhibicion' ? ' • Exhibición' : (cTag === 'nuevo' ? ' • Nuevo' : '');
                return `<option value="${d.id}" ${d.id === dev.id ? 'selected' : ''}>${d.title}${cTxt} (${formatCOP(d.price)})</option>`;
              }).join('')}
            </select>
          </div>

          <!-- Formulario de Configuración Dividido en Secciones -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <!-- Columna Izquierda: Datos del Producto & Fotos (7 cols) -->
            <div class="lg:col-span-7 space-y-5">
              
              <!-- 1. Título, Precio y Badges -->
              <div class="bg-white p-5 rounded-2xl border border-gray-200 space-y-4">
                <h5 class="text-xs font-black uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                  <span class="material-symbols-outlined text-primary text-base">info</span> 1. Información Principal del Producto
                </h5>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Nombre / Título Oficial *</label>
                    <input id="adm-i16-title" type="text" value="${dev.title.replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold text-gray-900">
                  </div>
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Precio Base Contado (COP) *</label>
                    <input id="adm-i16-price" type="number" step="1000" value="${dev.price}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-extrabold text-primary">
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Badge Superior en Escenario</label>
                    <input id="adm-i16-badge" type="text" value="${(dev.badge || 'Apple Intelligence Ready').replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-semibold">
                  </div>
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Etiqueta Nuevo / Exhibición</label>
                    <select id="adm-i16-condition" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-bold bg-white">
                      <option value="" ${!dev.condition ? 'selected' : ''}>Automático (${typeof getDeviceCondition === 'function' && getDeviceCondition({ ...dev, condition: '' }) === 'exhibicion' ? 'Exhibición' : 'Nuevo'})</option>
                      <option value="nuevo" ${dev.condition === 'nuevo' ? 'selected' : ''}>Nuevo</option>
                      <option value="exhibicion" ${dev.condition === 'exhibicion' ? 'selected' : ''}>Exhibición</option>
                      <option value="none" ${dev.condition === 'none' ? 'selected' : ''}>Sin etiqueta</option>
                    </select>
                  </div>
                  <div>
                    <label class="block font-bold text-gray-700 mb-1">Badge de Material (Barra Flotante)</label>
                    <input id="adm-i16-sticky-badge" type="text" value="${(cfg.stickyBadge || 'Titanio Grado 5').replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-semibold">
                  </div>
                </div>

                <div class="text-xs">
                  <label class="block font-bold text-gray-700 mb-1">Descripción del Producto</label>
                  <textarea id="adm-i16-desc" rows="2" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-normal">${dev.shortDesc || ''}</textarea>
                </div>
              </div>

              <!-- 2. Foto Principal en Escenario Hero & Fotos por Color -->
              <div class="bg-white p-5 rounded-2xl border border-gray-200 space-y-4">
                <div class="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h5 class="text-xs font-black uppercase tracking-wider text-gray-900 flex items-center gap-2">
                    <span class="material-symbols-outlined text-primary text-base">photo_camera</span> 2. Foto Principal en Escenario Hero &amp; Fotos por Color
                  </h5>
                  <span class="text-[11px] font-bold text-gray-500">${devColors.length} Colores Oficiales</span>
                </div>

                <!-- Foto Principal Base (Portada) -->
                <div class="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
                  <span class="text-[11px] font-extrabold text-gray-800 block">Foto Principal Predeterminada</span>
                  <div class="flex flex-col sm:flex-row items-center gap-4 text-xs">
                    <img id="adm-i16-img-preview" src="${dev.img}" class="w-24 h-24 rounded-2xl object-contain bg-white border border-gray-200 p-2 shrink-0 shadow-2xs">
                    <div class="flex-1 w-full space-y-2">
                      <label class="block font-bold text-gray-700 text-[11px]">URL de la Imagen o Subir desde tu PC</label>
                      <input id="adm-i16-img" type="text" value="${dev.img}" oninput="document.getElementById('adm-i16-img-preview').src=this.value" class="w-full px-3 py-2 rounded-xl border border-gray-300 text-[11px] bg-white font-mono">
                      <div class="flex flex-wrap items-center gap-2">
                        <label class="px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-primary text-white text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 shadow-sm transition-colors">
                          <span class="material-symbols-outlined text-sm">upload_file</span> Subir Foto desde PC
                          <input type="file" accept="image/*" class="hidden" onchange="handleAdminImageUpload(this, 'adm-i16-img', 'adm-i16-img-preview')">
                        </label>
                        <button type="button" onclick="document.getElementById('adm-i16-img').value=IMG_IPHONE_PRO; document.getElementById('adm-i16-img-preview').src=IMG_IPHONE_PRO;" class="px-2.5 py-1 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 text-[10px] font-semibold">Foto Oficial</button>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Fotos Individuales por cada Color del Teléfono -->
                <div class="space-y-3 pt-1">
                  <div class="flex items-center justify-between">
                    <div>
                      <h6 class="text-xs font-black text-gray-900 flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-sm text-primary">palette</span> Fotos según el Color del Celular
                      </h6>
                      <p class="text-[11px] text-gray-500">Al seleccionar un color en el configurador, el escenario hero y las miniaturas cambiarán a la foto que elijas aquí.</p>
                    </div>
                  </div>

                  <div class="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                    ${devColors.map((col, idx) => `
                      <div class="p-3 rounded-xl border border-gray-200 bg-white space-y-2 shadow-2xs hover:border-gray-300 transition-all">
                        <div class="flex items-center justify-between border-b border-gray-100 pb-1.5">
                          <div class="flex items-center gap-2 min-w-0">
                            <span class="w-4 h-4 rounded-full border border-gray-300 shrink-0 shadow-2xs" style="background-color: ${col.hex};"></span>
                            <span class="text-xs font-bold text-gray-900 truncate" title="${col.name}">${col.name}</span>
                          </div>
                          <span class="text-[10px] font-mono text-gray-400 shrink-0">Color #${idx + 1}</span>
                        </div>

                        <div class="flex items-center gap-3">
                          <img id="adm-i16-col-preview-${idx}" src="${col.img}" class="w-16 h-16 rounded-xl object-contain bg-gray-50 border border-gray-200 p-1 shrink-0">
                          <div class="flex-1 space-y-1.5 min-w-0">
                            <input id="adm-i16-col-img-${idx}" type="text" value="${col.img}" oninput="document.getElementById('adm-i16-col-preview-${idx}').src=this.value" placeholder="URL de imagen para este color..." class="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-[11px] bg-white font-mono">
                            <div class="flex items-center gap-2">
                              <label class="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-primary text-white text-[10px] font-bold cursor-pointer inline-flex items-center gap-1 transition-colors shadow-2xs">
                                <span class="material-symbols-outlined text-xs">upload_file</span> Subir Foto
                                <input type="file" accept="image/*" class="hidden" onchange="handleAdminImageUpload(this, 'adm-i16-col-img-${idx}', 'adm-i16-col-preview-${idx}')">
                              </label>
                              <button type="button" onclick="document.getElementById('adm-i16-col-img-${idx}').value=document.getElementById('adm-i16-img').value; document.getElementById('adm-i16-col-preview-${idx}').src=document.getElementById('adm-i16-img').value;" class="px-2 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 text-[10px] font-medium">Usar Portada</button>
                            </div>
                          </div>
                        </div>
                      </div>
                    `).join('')}
                  </div>
                </div>
              </div>

              <!-- 3. Especificaciones Técnicas de Ingeniería -->
              <div class="bg-white p-5 rounded-2xl border border-gray-200 space-y-3">
                <h5 class="text-xs font-black uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                  <span class="material-symbols-outlined text-primary text-base">memory</span> 3. Especificaciones de Ingeniería (1 por línea)
                </h5>
                <textarea id="adm-i16-specs" rows="4" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-mono text-[11px] leading-relaxed">${(dev.specs || []).join('\n')}</textarea>
              </div>

            </div>

            <!-- Columna Derecha: Variantes, Colores y Textos de Tienda (5 cols) -->
            <div class="lg:col-span-5 space-y-5">
              
              <!-- 4. Variantes de Almacenamiento & Precios -->
              <div class="bg-white p-5 rounded-2xl border border-gray-200 space-y-3">
                <h5 class="text-xs font-black uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                  <span class="material-symbols-outlined text-primary text-base">storage</span> 4. Capacidades y Precios (1 por línea)
                </h5>
                <p class="text-[11px] text-gray-500">Formato: <code>Capacidad - $Precio COP</code> (Ejemplo: <code>128 GB - $4.899.000</code>)</p>
                <textarea id="adm-i16-variants" rows="5" class="w-full px-3 py-2 rounded-xl border border-gray-300 font-mono text-[11px] leading-relaxed">${(dev.variants || []).join('\n')}</textarea>
              </div>

              <!-- 5. Textos de Garantía, Stock y Financiación -->
              <div class="bg-white p-5 rounded-2xl border border-gray-200 space-y-4 text-xs">
                <h5 class="text-xs font-black uppercase tracking-wider text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                  <span class="material-symbols-outlined text-primary text-base">verified</span> 5. Textos de Stock y Financiación
                </h5>
                <div>
                  <label class="block font-bold text-gray-700 mb-1">Estado de Stock</label>
                  <input id="adm-i16-stock" type="text" value="${(dev.stockStatus || '● En Stock Colombia').replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300 text-emerald-700 font-bold">
                </div>
                <div>
                  <label class="block font-bold text-gray-700 mb-1">Ubicación de Stock en Tiendas</label>
                  <input id="adm-i16-location" type="text" value="${(cfg.stockLocation || 'San Andresito de la 38 C.C. Caribe (Locales 136 y 197)').replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
                </div>
                <div>
                  <label class="block font-bold text-gray-700 mb-1">Texto de Garantía Oficial</label>
                  <input id="adm-i16-guarantee" type="text" value="${(cfg.guaranteeText || 'RedCover Colombia • Equipos Originales y Factura legal DIAN').replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
                </div>
                <div>
                  <label class="block font-bold text-gray-700 mb-1">Texto de Subtítulo / Barra Superior</label>
                  <input id="adm-i16-installment" type="text" value="${(cfg.installmentText || 'Garantía RedCover • Factura Legal').replace(/"/g, '&quot;')}" class="w-full px-3 py-2 rounded-xl border border-gray-300">
                </div>
              </div>

              <!-- Botón Guardar Cambios -->
              <div class="pt-2">
                <button type="button" onclick="saveAdminIphone16ProChanges()" class="w-full py-4 rounded-full crimson-btn text-white text-xs font-black uppercase tracking-wider shadow-xl flex items-center justify-center gap-2">
                  <span class="material-symbols-outlined text-lg">save</span> Guardar y Aplicar Cambios a configuracion.html
                </button>
              </div>

            </div>

          </div>
        </div>
      `;
    }

    function changeIphone16ProTarget(newId) {
      adminTargetManuallySelected = true;
      if (!cmsData.iphone16proConfig) cmsData.iphone16proConfig = {};
      cmsData.iphone16proConfig.baseDeviceId = newId;
      saveCMSState();
      renderAdminIphone16ProTab(document.getElementById('admin-tab-content'));
    }

    async function saveAdminIphone16ProChanges() {
      if (!cmsData.iphone16proConfig) cmsData.iphone16proConfig = {};
      const cfg = cmsData.iphone16proConfig;
      const targetId = document.getElementById('adm-i16-target-device')?.value || cfg.baseDeviceId || 'iphone-16-pro';
      cfg.baseDeviceId = targetId;

      let dev = allCatalogDevices.find(d => d.id === targetId);
      if (!dev) return;

      dev.title = document.getElementById('adm-i16-title').value.trim() || dev.title;
      dev.price = parseInt(document.getElementById('adm-i16-price').value, 10) || dev.price;
      const condEl = document.getElementById('adm-i16-condition');
      if (condEl) {
        if (condEl.value) dev.condition = condEl.value;
        else delete dev.condition;
      }
      dev.badge = document.getElementById('adm-i16-badge').value.trim() || dev.badge;
      dev.shortDesc = document.getElementById('adm-i16-desc').value.trim() || dev.shortDesc;
      dev.img = document.getElementById('adm-i16-img').value.trim() || dev.img;
      dev.stockStatus = document.getElementById('adm-i16-stock').value.trim() || '● En Stock';

      dev.specs = document.getElementById('adm-i16-specs').value.split('\n').map(s => s.trim()).filter(Boolean);
      dev.variants = document.getElementById('adm-i16-variants').value.split('\n').map(s => s.trim()).filter(Boolean);

      cfg.stickyBadge = document.getElementById('adm-i16-sticky-badge').value.trim() || 'Titanio Grado 5';
      cfg.stockLocation = document.getElementById('adm-i16-location').value.trim();
      cfg.guaranteeText = document.getElementById('adm-i16-guarantee').value.trim();
      cfg.installmentText = document.getElementById('adm-i16-installment').value.trim();

      // Guardar fotos personalizadas por color
      dev.colorImages = Array.isArray(dev.colorImages) ? dev.colorImages : [];
      const currentDevColors = getDeviceColorOptions(dev);
      currentDevColors.forEach((col, idx) => {
        const inputEl = document.getElementById(`adm-i16-col-img-${idx}`);
        if (inputEl) {
          const val = inputEl.value.trim();
          dev.colorImages[idx] = val || col.img || dev.img;
        }
      });
      if (Array.isArray(dev.colors)) {
        dev.colors.forEach((c, idx) => {
          if (dev.colorImages[idx]) c.img = dev.colorImages[idx];
        });
      }

      if (typeof initProductConfigurator === 'function') {
        try {
          localStorage.setItem('redcover_selected_device_id', targetId);
          const currentUrl = new URL(window.location.href);
          if (currentUrl.searchParams.get('id') !== targetId) {
            currentUrl.searchParams.set('id', targetId);
            window.history.replaceState({}, '', currentUrl.toString());
          }
        } catch (e) {}
        initProductConfigurator();
      } else {
        renderAllCMSContent();
      }

      showToast('⏳ Guardando cambios en el servidor...');
      await saveCMSState();
      showToast(`✅ ¡"${dev.title}" guardado y actualizado en configuracion.html!`);
      renderAdminIphone16ProTab(document.getElementById('admin-tab-content'));
    }

    async function resetStoreToFactoryDefaults() {
      if (!confirm('¿Restaurar todo el catálogo y textos del CMS a los valores de fábrica? Esta acción sobrescribirá la base de datos.')) return;
      localStorage.removeItem(CMS_STORAGE_KEY);
      allCatalogDevices = JSON.parse(JSON.stringify(factoryCatalogDevices));
      cmsData = JSON.parse(JSON.stringify(defaultCMSData));
      renderAllCMSContent();
      switchAdminTab(currentAdminTab);
      await saveCMSState();
      showToast('Catálogo y configuración restaurados y sincronizados');
    }

    // Inicializar Catálogo, CMS y Carrito al cargar la página
    window.addEventListener('DOMContentLoaded', () => {
      const hasCached = hydrateLocalCMSCache();
      if (hasCached) {
        renderAllCMSContent();
      }
      loadCMSState(hasCached);
      if (typeof updateCartUI === 'function') updateCartUI();
      else if (typeof updateCartDrawerUI === 'function') updateCartDrawerUI();
      if (window.location.hash) {
        const h = window.location.hash.replace('#', '');
        if (h === 'admin') {
          setTimeout(() => openAdminPanel(), 200);
        } else if (['iphone', 'airpods', 'mac', 'ipad', 'watch', 'samsung', 'gafas'].includes(h)) {
          if (typeof filterDevices === 'function') filterDevices(h);
        }
      }
    });