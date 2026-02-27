// 1. Base de datos de autos
const autos = [
    {
        modelo: "Toyota Agya",
        precio: "/.12.000 - $/.14.500",
        imagen: "img/toyota_agya.webp",
        whatsapp: "51905550647"
    },
    {
        modelo: "Toyota Yaris",
        precio: "/.18.000 - $/.21.200",
        imagen: "img/toyota_yaris.webp",
        whatsapp: "51905550647"
    },
    {
        modelo: "Toyota Raize",
        precio: "/.16.000 - $/.19.000",
        imagen: "img/toyota_raize.webp",
        whatsapp: "51905550647"
    },
    {
        modelo: "Toyota Avanza",
        precio: "/.19.600 - $/.22.600",
        imagen: "img/toyota_avanza.webp",
        whatsapp: "51905550647"
    },
    {
        modelo: "Toyota Rush",
        precio: "/.22.600 - $/.26.700",
        imagen: "img/toyota_rush.webp",
        whatsapp: "51905550647"
    },
    {
        modelo: "Toyota Yaris Cros",
        precio: "/.23.000 - $/.29.000",
        imagen: "img/toyota_yaris_cros.webp",
        whatsapp: "51905550647"
    },
    {
        modelo: "Toyota Corolla Cros",
        precio: "/.26.000 - $/.36.000",
        imagen: "img/toyota_corolla_cros.webp",
        whatsapp: "51905550647"
    },
    {
        modelo: "Toyota RAV4",
        precio: "/.32.600 - $/.47.600",
        imagen: "img/toyota_rav4.webp",
        whatsapp: "51905550647"
    },
    {
        modelo: "Toyota LC PRADO",
        precio: "/.83.000 - $/.93.840",
        imagen: "img/toyota_.webp",
        whatsapp: "51905550647"
    },
    {
        modelo: "Toyota 4RUNNER",
        precio: "/.75.000 - $/.83.000",
        imagen: "img/toyota_.webp",
        whatsapp: "51905550647"
    }
];

// 2. Referencia al contenedor principal
const contenedor = document.getElementById('catalogo-container');

// 3. Función para generar las tarjetas en el HTML
function cargarAutos(lista) {
    contenedor.innerHTML = ''; // Limpiamos el contenedor

    lista.forEach(auto => {
        // Configuramos el mensaje de WhatsApp
        const mensaje = `Hola! Me interesa el ${auto.modelo} que vi en el catálogo. Precio: $${auto.precio.toLocaleString()}`;
        const mensajeCodificado = encodeURIComponent(mensaje);
        const linkWhatsApp = `https://wa.me/${auto.whatsapp}?text=${mensajeCodificado}`;

        // Creamos el elemento article
        const card = document.createElement('article');
        card.classList.add('auto-card');

        card.innerHTML = `
            <div class="image-container">
                <img src="${auto.imagen}" alt="${auto.modelo}" onerror="this.src='https://via.placeholder.com/400x300?text=Error+de+Imagen'">
            </div>
            <div class="info-container">
                <h3>${auto.modelo}</h3>
                <p class="precio">$${auto.precio.toLocaleString()}</p>
                <a href="${linkWhatsApp}" class="btn-whatsapp" target="_blank">
                   <i class="fab fa-whatsapp"></i> Consultar
                </a>
            </div>
        `;
        
        contenedor.appendChild(card);
    });
}

// 4. Lógica del buscador único
const buscador = document.getElementById('input-busqueda');

buscador.addEventListener('keyup', (e) => {
    const textoUsuario = e.target.value.toLowerCase();
    
    const autosFiltrados = autos.filter(auto => 
        auto.modelo.toLowerCase().includes(textoUsuario)
    );

    if (autosFiltrados.length === 0) {
        contenedor.innerHTML = `
            <div class="no-results">
                <p>Lo sentimos, no encontramos un "${e.target.value}". 😕</p>
            </div>
        `;
    } else {
        cargarAutos(autosFiltrados);
    }
});

// 5. ¡ARRANQUE! Mostramos todos los autos al cargar la página
cargarAutos(autos);