// Efecto de chispas metálicas al mover el mouse rápido
(() => {
    // Canvas a pantalla completa que no bloquea los clicks
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    function ajustarTamano() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    ajustarTamano();
    window.addEventListener('resize', ajustarTamano);

    const chispas = [];

    // Estado del mouse para calcular velocidad
    let mouseX = null;
    let mouseY = null;
    const VELOCIDAD_MINIMA = 18; // px por movimiento para empezar a soltar chispas

    // Colores tipo metal caliente: blanco -> amarillo -> naranja
    const colores = ['#ffffff', '#fff4c2', '#ffd24d', '#ff9d1e', '#ff6a00'];

    function crearChispa(x, y, dirX, dirY, intensidad) {
        // Dispersión: parte en la dirección del mouse, parte aleatoria
        const angulo = Math.random() * Math.PI * 2;
        const fuerza = Math.random() * 4 + 2;
        chispas.push({
            x: x,
            y: y,
            vx: dirX * 0.25 + Math.cos(angulo) * fuerza,
            vy: dirY * 0.25 + Math.sin(angulo) * fuerza - 1,
            vida: 1,
            decaimiento: Math.random() * 0.03 + 0.02,
            tamano: Math.random() * 2 + 1,
            color: colores[Math.floor(Math.random() * colores.length)]
        });
    }

    window.addEventListener('mousemove', (e) => {
        if (mouseX === null) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            return;
        }

        const dx = e.clientX - mouseX;
        const dy = e.clientY - mouseY;
        const velocidad = Math.sqrt(dx * dx + dy * dy);

        if (velocidad > VELOCIDAD_MINIMA) {
            // Cuanto más rápido, más chispas (con tope)
            const cantidad = Math.min(Math.floor(velocidad / 6), 12);
            for (let i = 0; i < cantidad; i++) {
                crearChispa(e.clientX, e.clientY, dx, dy, velocidad);
            }
        }

        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animar() {
        // Limpieza con leve rastro para que dejen estela
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
        // No pintamos fondo negro completo para no tapar la página:
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Modo aditivo para brillo tipo fuego
        ctx.globalCompositeOperation = 'lighter';

        for (let i = chispas.length - 1; i >= 0; i--) {
            const c = chispas[i];

            // Física
            c.vx *= 0.96;        // fricción del aire
            c.vy += 0.18;        // gravedad
            c.x += c.vx;
            c.y += c.vy;
            c.vida -= c.decaimiento;

            if (c.vida <= 0) {
                chispas.splice(i, 1);
                continue;
            }

            const radio = c.tamano * c.vida;
            ctx.globalAlpha = c.vida;

            // Halo brillante
            ctx.shadowBlur = 8;
            ctx.shadowColor = c.color;
            ctx.fillStyle = c.color;
            ctx.beginPath();
            ctx.arc(c.x, c.y, radio, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        requestAnimationFrame(animar);
    }

    animar();
})();
