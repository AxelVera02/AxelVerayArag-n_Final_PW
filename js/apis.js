// Funciones para integración con APIs
// Archivo corregido sin redeclaraciones de variables

// ==========================================
// API DEL CLIMA (OpenWeather)
// ==========================================
const API_KEY = '16c48a32c0099792c82a699be85e4a8c';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Elementos del DOM - Clima
const formulario = document.getElementById('formulario-clima');
const inputCiudad = document.getElementById('ciudad-input');
const indicadorCargaClima = document.getElementById('indicador-carga');
const mensajeErrorClima = document.getElementById('mensaje-error');
const resultadosClima = document.getElementById('resultados-clima');

// Elementos de resultados
const nombreCiudad = document.getElementById('nombre-ciudad');
const horaLocal = document.getElementById('hora-local');
const horaCiudad = document.getElementById('hora-ciudad');
const iconoClima = document.getElementById('icono-clima');
const temperatura = document.getElementById('temperatura');
const descripcionClima = document.getElementById('descripcion-clima');
const tempDetalle = document.getElementById('temp-detalle');
const humedadDetalle = document.getElementById('humedad-detalle');
const sensacionDetalle = document.getElementById('sensacion-detalle');
const vientoDetalle = document.getElementById('viento-detalle');
const presionDetalle = document.getElementById('presion-detalle');
const visibilidadDetalle = document.getElementById('visibilidad-detalle');

// Mapeo de iconos de clima
const iconosClima = {
    '01d': '☀️', '01n': '🌙', '02d': '🌤️', '02n': '🌤️',
    '03d': '☁️', '03n': '☁️', '04d': '☁️', '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️', '10d': '🌦️', '10n': '🌧️',
    '11d': '⛈️', '11n': '⛈️', '13d': '❄️', '13n': '❄️',
    '50d': '🌫️', '50n': '🌫️'
};

// Event Listeners - Clima
if (formulario) {
    formulario.addEventListener('submit', async (e) => {
        e.preventDefault();
        const ciudad = inputCiudad.value.trim();
        if (ciudad === '') {
            mostrarErrorClima('Por favor, ingresa el nombre de una ciudad');
            return;
        }
        await obtenerClima(ciudad);
    });
}

if (inputCiudad) {
    inputCiudad.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            formulario.dispatchEvent(new Event('submit'));
        }
    });
}

// Funciones Clima
async function obtenerClima(ciudad) {
    try {
        mostrarCargaClima(true);
        ocultarErrorClima();
        ocultarResultadosClima();

        const url = `${BASE_URL}?q=${encodeURIComponent(ciudad)}&appid=${API_KEY}&units=metric&lang=es`;
        const respuesta = await fetch(url);

        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                throw new Error('Ciudad no encontrada. Por favor, verifica el nombre.');
            } else if (respuesta.status === 401) {
                throw new Error('API key inválida. Por favor, configura una clave válida.');
            } else {
                throw new Error('Error al obtener los datos del clima');
            }
        }

        const datos = await respuesta.json();
        mostrarClima(datos);

    } catch (error) {
        console.error('Error:', error);
        mostrarErrorClima(error.message);
    } finally {
        mostrarCargaClima(false);
    }
}

function mostrarClima(datos) {
    try {
        const ciudad = datos.name;
        const pais = datos.sys.country;
        const temp = Math.round(datos.main.temp);
        const humedad = datos.main.humidity;
        const sensacion = Math.round(datos.main.feels_like);
        const descripcion = datos.weather[0].description;
        const icono = datos.weather[0].icon;
        const viento = (datos.wind.speed * 3.6).toFixed(1);
        const presion = datos.main.pressure;
        const visibilidad = (datos.visibility / 1000).toFixed(2);
        const timezoneOffset = datos.timezone;

        nombreCiudad.textContent = `${ciudad}, ${pais}`;
        horaLocal.textContent = obtenerHoraLocal();
        horaCiudad.textContent = obtenerHoraCiudad(timezoneOffset);
        iconoClima.textContent = iconosClima[icono] || '🌡️';
        temperatura.textContent = temp;
        descripcionClima.textContent = descripcion;

        tempDetalle.textContent = `${temp}°C`;
        humedadDetalle.textContent = `${humedad}%`;
        sensacionDetalle.textContent = `${sensacion}°C`;
        vientoDetalle.textContent = `${viento} km/h`;
        presionDetalle.textContent = `${presion} hPa`;
        visibilidadDetalle.textContent = `${visibilidad} km`;

        mostrarResultadosClima(true);

    } catch (error) {
        console.error('Error al procesar datos:', error);
        mostrarErrorClima('Error al procesar los datos del clima');
    }
}

function obtenerHoraLocal() {
    const fecha = new Date();
    const opciones = {
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    return fecha.toLocaleString('es-ES', opciones);
}

function obtenerHoraCiudad(timezoneOffset) {
    const ahora = new Date();
    const timestampUTC = ahora.getTime();
    const horaCity = new Date(timestampUTC + timezoneOffset * 1000);

    const horas = String(horaCity.getUTCHours()).padStart(2, '0');
    const minutos = String(horaCity.getUTCMinutes()).padStart(2, '0');
    const segundos = String(horaCity.getUTCSeconds()).padStart(2, '0');

    const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const dia = diasSemana[horaCity.getUTCDay()];

    return `${dia} ${horas}:${minutos}:${segundos}`;
}

function mostrarCargaClima(mostrar) {
    if (indicadorCargaClima) {
        mostrar ? indicadorCargaClima.classList.remove('oculto') : indicadorCargaClima.classList.add('oculto');
    }
}

function mostrarErrorClima(mensaje) {
    if (mensajeErrorClima) {
        mensajeErrorClima.textContent = `❌ ${mensaje}`;
        mensajeErrorClima.classList.remove('oculto');
    }
}

function ocultarErrorClima() {
    if (mensajeErrorClima) {
        mensajeErrorClima.classList.add('oculto');
    }
}

function mostrarResultadosClima(mostrar) {
    if (resultadosClima) {
        mostrar ? resultadosClima.classList.remove('oculto') : resultadosClima.classList.add('oculto');
    }
}

function ocultarResultadosClima() {
    if (resultadosClima) {
        resultadosClima.classList.add('oculto');
    }
}

// ==========================================
// API DE PAÍSES (REST Countries)
// ==========================================
const BASE_URL_PAISES = 'https://restcountries.com/v3.1/name/';

const formularioPaises = document.getElementById('formulario-paises');
const paisInput = document.getElementById('pais-input');
const indicadorCargaPaises = document.getElementById('indicador-carga');
const mensajeErrorPaises = document.getElementById('mensaje-error');
const resultadosPais = document.getElementById('resultados-pais');

if (formularioPaises) {
    formularioPaises.addEventListener('submit', buscarPais);
}

async function buscarPais(e) {
    e.preventDefault();
    const paisBusqueda = paisInput.value.trim().toLowerCase();

    if (!paisBusqueda) {
        mostrarErrorPaises('Por favor ingresa el nombre de un país');
        return;
    }

    mostrarCargaPaises(true);
    limpiarResultadosPaises();

    try {
        let respuesta = await fetch(`${BASE_URL_PAISES}${paisBusqueda}?fullText=false`);

        if (!respuesta.ok || respuesta.status === 404) {
            respuesta = await fetch(`${BASE_URL_PAISES}${paisBusqueda}?fullText=true`);
        }

        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                mostrarErrorPaises('País no encontrado. Intenta con otro nombre o código ISO (ej: "NL" para Países Bajos, "RU" para Rusia).');
            } else {
                mostrarErrorPaises('Error al conectar con la API');
            }
            mostrarCargaPaises(false);
            return;
        }

        const datos = await respuesta.json();

        if (datos.length > 0) {
            mostrarPais(datos[0]);
        } else {
            mostrarErrorPaises('País no encontrado. Intenta con otro nombre o código ISO.');
        }

    } catch (error) {
        console.error('Error:', error);
        mostrarErrorPaises('Error al obtener los datos del país');
    } finally {
        mostrarCargaPaises(false);
    }
}

function mostrarPais(pais) {
    const nombre = pais.name?.common || pais.name?.official || 'N/A';
    const capital = pais.capital?.[0] || 'N/A';
    const poblacion = pais.population ? pais.population.toLocaleString('es-ES') : 'N/A';
    const region = pais.region || 'N/A';
    const area = pais.area ? pais.area.toLocaleString('es-ES') : 'N/A';
    const bandera = pais.flags?.svg || pais.flags?.png || '';

    let idiomas = 'N/A';
    if (pais.languages) {
        idiomas = Object.values(pais.languages).join(', ');
    }

    let zonas = 'N/A';
    if (pais.timezones) {
        zonas = pais.timezones.slice(0, 2).join(', ');
    }

    document.getElementById('nombre-pais').textContent = nombre;
    document.getElementById('bandera-pais').src = bandera;
    document.getElementById('bandera-pais').alt = `Bandera de ${nombre}`;
    document.getElementById('capital-pais').textContent = capital;
    document.getElementById('poblacion-pais').textContent = poblacion;
    document.getElementById('region-pais').textContent = region;
    document.getElementById('area-pais').textContent = area;
    document.getElementById('idiomas-pais').textContent = idiomas;
    document.getElementById('zonas-pais').textContent = zonas;

    resultadosPais.classList.remove('oculto');
}

function mostrarCargaPaises(mostrar) {
    if (indicadorCargaPaises) {
        mostrar ? indicadorCargaPaises.classList.remove('oculto') : indicadorCargaPaises.classList.add('oculto');
    }
}

function mostrarErrorPaises(mensaje) {
    if (mensajeErrorPaises) {
        mensajeErrorPaises.textContent = mensaje;
        mensajeErrorPaises.classList.remove('oculto');
        setTimeout(() => {
            mensajeErrorPaises.classList.add('oculto');
        }, 5000);
    }
}

function limpiarResultadosPaises() {
    if (mensajeErrorPaises) mensajeErrorPaises.classList.add('oculto');
    if (resultadosPais) resultadosPais.classList.add('oculto');
}

// ==========================================
// API DE POKÉMON (PokéAPI)
// ==========================================
const BASE_URL_POKEMON = 'https://pokeapi.co/api/v2/pokemon/';

const formularioPokemon = document.getElementById('formulario-pokemon');
const pokemonInput = document.getElementById('pokemon-input');
const indicadorCargaPokemon = document.getElementById('indicador-carga');
const mensajeErrorPokemon = document.getElementById('mensaje-error');
const resultadosPokemon = document.getElementById('resultados-pokemon');

if (formularioPokemon) {
    formularioPokemon.addEventListener('submit', buscarPokemon);
}

async function buscarPokemon(e) {
    e.preventDefault();
    const pokemonBusqueda = pokemonInput.value.trim().toLowerCase();

    if (!pokemonBusqueda) {
        mostrarErrorPokemon('Por favor ingresa el nombre o ID de un Pokémon');
        return;
    }

    mostrarCargaPokemon(true);
    limpiarResultadosPokemon();

    try {
        const respuesta = await fetch(`${BASE_URL_POKEMON}${pokemonBusqueda}`);

        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                mostrarErrorPokemon('Pokémon no encontrado. Intenta con otro nombre o ID.');
            } else {
                mostrarErrorPokemon('Error al conectar con la API');
            }
            mostrarCargaPokemon(false);
            return;
        }

        const datos = await respuesta.json();
        mostrarPokemon(datos);

    } catch (error) {
        console.error('Error:', error);
        mostrarErrorPokemon('Error al obtener los datos del Pokémon');
    } finally {
        mostrarCargaPokemon(false);
    }
}

function mostrarPokemon(pokemon) {
    const nombre = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
    const id = pokemon.id;
    const imagen = pokemon.sprites?.other?.['official-artwork']?.front_default ||
        pokemon.sprites?.front_default || '';
    const peso = pokemon.weight ? (pokemon.weight / 10) + ' kg' : 'N/A';
    const altura = pokemon.height ? (pokemon.height / 10) + ' m' : 'N/A';

    let tipos = pokemon.types?.map(t => t.type.name.toUpperCase()).join(', ') || 'N/A';

    const stats = pokemon.stats;
    const velocidad = stats?.find(s => s.stat.name === 'speed')?.base_stat || 'N/A';
    const ataque = stats?.find(s => s.stat.name === 'attack')?.base_stat || 'N/A';

    document.getElementById('nombre-pokemon').textContent = nombre;
    document.getElementById('imagen-pokemon').src = imagen;
    document.getElementById('imagen-pokemon').alt = nombre;
    document.getElementById('id-pokemon').textContent = `#${id}`;
    document.getElementById('tipo-pokemon').textContent = tipos;
    document.getElementById('peso-pokemon').textContent = peso;
    document.getElementById('altura-pokemon').textContent = altura;
    document.getElementById('velocidad-pokemon').textContent = velocidad;
    document.getElementById('ataque-pokemon').textContent = ataque;

    const habilidadesLista = document.getElementById('habilidades-lista');
    if (pokemon.abilities && pokemon.abilities.length > 0) {
        habilidadesLista.innerHTML = pokemon.abilities
            .map(a => `<span class="habilidad-badge">${a.ability.name}</span>`)
            .join('');
    } else {
        habilidadesLista.innerHTML = '<span class="habilidad-badge">N/A</span>';
    }

    resultadosPokemon.classList.remove('oculto');
}

function mostrarCargaPokemon(mostrar) {
    if (indicadorCargaPokemon) {
        mostrar ? indicadorCargaPokemon.classList.remove('oculto') : indicadorCargaPokemon.classList.add('oculto');
    }
}

function mostrarErrorPokemon(mensaje) {
    if (mensajeErrorPokemon) {
        mensajeErrorPokemon.textContent = mensaje;
        mensajeErrorPokemon.classList.remove('oculto');
        setTimeout(() => {
            mensajeErrorPokemon.classList.add('oculto');
        }, 5000);
    }
}

function limpiarResultadosPokemon() {
    if (mensajeErrorPokemon) mensajeErrorPokemon.classList.add('oculto');
    if (resultadosPokemon) resultadosPokemon.classList.add('oculto');
}

// ==========================================
// API DE RICK & MORTY
// ==========================================
const BASE_URL_RICK = 'https://rickandmortyapi.com/api/character/';

const formularioRick = document.getElementById('formulario-rick');
const rickInput = document.getElementById('rick-input');
const indicadorCargaRick = document.getElementById('indicador-carga');
const mensajeErrorRick = document.getElementById('mensaje-error');
const resultadosRick = document.getElementById('resultados-rick');

if (formularioRick) {
    formularioRick.addEventListener('submit', buscarPersonaje);
}

async function buscarPersonaje(e) {
    e.preventDefault();
    const idBusqueda = rickInput.value.trim();

    if (!idBusqueda) {
        mostrarErrorRick('Por favor ingresa el ID del personaje');
        return;
    }

    if (isNaN(idBusqueda)) {
        mostrarErrorRick('El ID debe ser un número');
        return;
    }

    mostrarCargaRick(true);
    limpiarResultadosRick();

    try {
        const respuesta = await fetch(`${BASE_URL_RICK}${idBusqueda}`);

        if (!respuesta.ok) {
            if (respuesta.status === 404) {
                mostrarErrorRick('Personaje no encontrado. ID válido: 1-826');
            } else {
                mostrarErrorRick('Error al conectar con la API');
            }
            mostrarCargaRick(false);
            return;
        }

        const datos = await respuesta.json();
        mostrarPersonaje(datos);

    } catch (error) {
        console.error('Error:', error);
        mostrarErrorRick('Error al obtener los datos del personaje');
    } finally {
        mostrarCargaRick(false);
    }
}

function mostrarPersonaje(personaje) {
    const nombre = personaje.name || 'N/A';
    const id = personaje.id || 'N/A';
    const imagen = personaje.image || '';
    const estado = personaje.status || 'N/A';
    const especie = personaje.species || 'N/A';
    const genero = personaje.gender || 'N/A';
    const origen = personaje.origin?.name || 'N/A';
    const ubicacion = personaje.location?.name || 'N/A';

    document.getElementById('nombre-rick').textContent = nombre;
    document.getElementById('imagen-rick').src = imagen;
    document.getElementById('imagen-rick').alt = nombre;
    document.getElementById('id-rick').textContent = id;

    const estadoElement = document.getElementById('estado-rick');
    estadoElement.textContent = estado;
    estadoElement.className = 'valor';
    if (estado === 'Alive') {
        estadoElement.classList.add('estado-vivo');
    } else if (estado === 'Dead') {
        estadoElement.classList.add('estado-muerto');
    } else {
        estadoElement.classList.add('estado-desconocido');
    }

    document.getElementById('especie-rick').textContent = especie;
    document.getElementById('genero-rick').textContent = genero;
    document.getElementById('origen-rick').textContent = origen;
    document.getElementById('ubicacion-rick').textContent = ubicacion;

    resultadosRick.classList.remove('oculto');
}

function mostrarCargaRick(mostrar) {
    if (indicadorCargaRick) {
        mostrar ? indicadorCargaRick.classList.remove('oculto') : indicadorCargaRick.classList.add('oculto');
    }
}

function mostrarErrorRick(mensaje) {
    if (mensajeErrorRick) {
        mensajeErrorRick.textContent = mensaje;
        mensajeErrorRick.classList.remove('oculto');
        setTimeout(() => {
            mensajeErrorRick.classList.add('oculto');
        }, 5000);
    }
}

function limpiarResultadosRick() {
    if (mensajeErrorRick) mensajeErrorRick.classList.add('oculto');
    if (resultadosRick) resultadosRick.classList.add('oculto');
}

// ==========================================
// API DE CRIPTOMONEDAS (CoinGecko)
// ==========================================
const BASE_URL_CRIPTO = 'https://api.coingecko.com/api/v3/simple/price?ids=';

const criptosMap = {
    'bitcoin': 'bitcoin',
    'ethereum': 'ethereum',
    'cardano': 'cardano',
    'solana': 'solana',
    'ripple': 'ripple',
    'polkadot': 'polkadot',
    'dogecoin': 'dogecoin',
    'litecoin': 'litecoin',
    'chainlink': 'chainlink',
    'uniswap': 'uniswap'
};

const formularioCripto = document.getElementById('formulario-cripto');
const criptoSelect = document.getElementById('cripto-select');
const indicadorCargaCripto = document.getElementById('indicador-carga');
const mensajeErrorCripto = document.getElementById('mensaje-error');
const resultadosCripto = document.getElementById('resultados-cripto');

if (formularioCripto) {
    formularioCripto.addEventListener('submit', buscarCripto);
}

async function buscarCripto(e) {
    e.preventDefault();
    const criptoBusqueda = criptoSelect.value;

    if (!criptoBusqueda) {
        mostrarErrorCripto('Por favor selecciona una criptomoneda');
        return;
    }

    mostrarCargaCripto(true);
    limpiarResultadosCripto();

    try {
        const params = 'vs_currencies=usd&include_market_cap=true&include_24hr_vol=true&include_24hr_change=true&include_7d_change=true&include_market_cap_change_24h=true&precision=2';
        const respuesta = await fetch(`${BASE_URL_CRIPTO}${criptosMap[criptoBusqueda]}&${params}`);

        if (!respuesta.ok) {
            mostrarErrorCripto('Error al conectar con la API');
            mostrarCargaCripto(false);
            return;
        }

        const datos = await respuesta.json();
        const criptoData = datos[criptosMap[criptoBusqueda]];

        if (criptoData) {
            mostrarCripto(criptoBusqueda, criptoData);
        } else {
            mostrarErrorCripto('Datos no disponibles para esta criptomoneda');
        }

    } catch (error) {
        console.error('Error:', error);
        mostrarErrorCripto('Error al obtener los datos de la criptomoneda');
    } finally {
        mostrarCargaCripto(false);
    }
}

function mostrarCripto(cripto, datos) {
    const nombreMap = {
        'bitcoin': 'Bitcoin', 'ethereum': 'Ethereum', 'cardano': 'Cardano',
        'solana': 'Solana', 'ripple': 'Ripple', 'polkadot': 'Polkadot',
        'dogecoin': 'Dogecoin', 'litecoin': 'Litecoin', 'chainlink': 'Chainlink',
        'uniswap': 'Uniswap'
    };

    const simboloMap = {
        'bitcoin': 'BTC', 'ethereum': 'ETH', 'cardano': 'ADA',
        'solana': 'SOL', 'ripple': 'XRP', 'polkadot': 'DOT',
        'dogecoin': 'DOGE', 'litecoin': 'LTC', 'chainlink': 'LINK',
        'uniswap': 'UNI'
    };

    const nombre = nombreMap[cripto] || cripto;
    const simbolo = simboloMap[cripto] || cripto.toUpperCase();

    const precio = datos.usd ? `$${datos.usd.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'N/A';
    const cambio24h = datos.usd_24h_change ? `${datos.usd_24h_change.toFixed(2)}%` : 'N/A';
    const cambio7d = datos.usd_7d_change ? `${datos.usd_7d_change.toFixed(2)}%` : 'N/A';
    const marketCap = datos.usd_market_cap ? `$${(datos.usd_market_cap / 1e9).toFixed(2)}B` : 'N/A';
    const volumen = datos.usd_24h_vol ? `$${(datos.usd_24h_vol / 1e6).toFixed(2)}M` : 'N/A';

    document.getElementById('nombre-cripto').textContent = nombre;
    document.getElementById('simbolo-cripto').textContent = simbolo;
    document.getElementById('precio-cripto').textContent = precio;

    const cambio24Element = document.getElementById('cambio24-cripto');
    cambio24Element.textContent = cambio24h;
    cambio24Element.className = 'valor';
    if (datos.usd_24h_change > 0) {
        cambio24Element.classList.add('positivo');
        cambio24Element.textContent = '📈 ' + cambio24h;
    } else if (datos.usd_24h_change < 0) {
        cambio24Element.classList.add('negativo');
        cambio24Element.textContent = '📉 ' + cambio24h;
    }

    const cambio7Element = document.getElementById('cambio7-cripto');
    cambio7Element.textContent = cambio7d;
    cambio7Element.className = 'valor';
    if (datos.usd_7d_change > 0) {
        cambio7Element.classList.add('positivo');
    } else if (datos.usd_7d_change < 0) {
        cambio7Element.classList.add('negativo');
    }

    document.getElementById('marketcap-cripto').textContent = marketCap;
    document.getElementById('volumen-cripto').textContent = volumen;
    document.getElementById('supply-cripto').textContent = 'Disponible en CoinGecko';

    const ahora = new Date();
    const fechaFormato = ahora.toLocaleString('es-ES');
    document.getElementById('fecha-actualizacion').textContent = `Última actualización: ${fechaFormato}`;

    resultadosCripto.classList.remove('oculto');
}

function mostrarCargaCripto(mostrar) {
    if (indicadorCargaCripto) {
        mostrar ? indicadorCargaCripto.classList.remove('oculto') : indicadorCargaCripto.classList.add('oculto');
    }
}

function mostrarErrorCripto(mensaje) {
    if (mensajeErrorCripto) {
        mensajeErrorCripto.textContent = mensaje;
        mensajeErrorCripto.classList.remove('oculto');
        setTimeout(() => {
            mensajeErrorCripto.classList.add('oculto');
        }, 5000);
    }
}

function limpiarResultadosCripto() {
    if (mensajeErrorCripto) mensajeErrorCripto.classList.add('oculto');
    if (resultadosCripto) resultadosCripto.classList.add('oculto');
}