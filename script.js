// ============================================
// SISTEMA DE ESTRELLAS AVANZADO CON CANVAS
// ============================================
class Starfield {
    constructor() {
        this.canvas = document.getElementById('starfield');
        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.shootingStars = [];
        this.resize();
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        // Crear estrellas estáticas
        for (let i = 0; i < 200; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2,
                speed: Math.random() * 0.5 + 0.1,
                brightness: Math.random(),
                twinkleSpeed: Math.random() * 0.02 + 0.01
            });
        }
        
        // Crear estrellas fugaces periódicamente
        setInterval(() => this.createShootingStar(), 3000);
    }
    
    createShootingStar() {
        this.shootingStars.push({
            x: Math.random() * this.canvas.width,
            y: Math.random() * (this.canvas.height / 2),
            length: Math.random() * 100 + 50,
            speed: Math.random() * 10 + 5,
            angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
            life: 1
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Dibujar estrellas estáticas
        this.stars.forEach(star => {
            star.brightness += star.twinkleSpeed;
            const alpha = 0.5 + Math.sin(star.brightness) * 0.5;
            
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            this.ctx.fill();
            
            // Mover estrellas lentamente
            star.y -= star.speed;
            if (star.y < 0) star.y = this.canvas.height;
        });
        
        // Dibujar estrellas fugaces
        this.shootingStars = this.shootingStars.filter(star => {
            star.x -= star.speed * Math.cos(star.angle);
            star.y += star.speed * Math.sin(star.angle);
            star.life -= 0.02;
            
            if (star.life > 0) {
                const gradient = this.ctx.createLinearGradient(
                    star.x, star.y,
                    star.x - star.length * Math.cos(star.angle),
                    star.y + star.length * Math.sin(star.angle)
                );
                gradient.addColorStop(0, `rgba(255, 255, 255, ${star.life})`);
                gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);
                
                this.ctx.beginPath();
                this.ctx.moveTo(star.x, star.y);
                this.ctx.lineTo(
                    star.x - star.length * Math.cos(star.angle),
                    star.y + star.length * Math.sin(star.angle)
                );
                this.ctx.strokeStyle = gradient;
                this.ctx.lineWidth = 2;
                this.ctx.stroke();
                
                return true;
            }
            return false;
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// SISTEMA DE PARTÍCULAS
// ============================================
class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particles');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.resize();
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        // Crear partículas doradas flotantes
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                this.createParticle();
            }, i * 200);
        }
        
        // Crear partículas continuamente
        setInterval(() => this.createParticle(), 500);
    }
    
    createParticle() {
        this.particles.push({
            x: Math.random() * this.canvas.width,
            y: this.canvas.height + 10,
            size: Math.random() * 4 + 2,
            speedY: Math.random() * 2 + 1,
            speedX: (Math.random() - 0.5) * 2,
            life: 1,
            color: `hsl(${45 + Math.random() * 15}, 100%, ${50 + Math.random() * 30}%)`
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles = this.particles.filter(particle => {
            particle.y -= particle.speedY;
            particle.x += particle.speedX;
            particle.life -= 0.005;
            
            if (particle.life > 0) {
                this.ctx.beginPath();
                this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                this.ctx.fillStyle = particle.color;
                this.ctx.globalAlpha = particle.life;
                this.ctx.fill();
                
                // Efecto de brillo
                this.ctx.shadowBlur = 10;
                this.ctx.shadowColor = particle.color;
                this.ctx.fill();
                this.ctx.shadowBlur = 0;
                this.ctx.globalAlpha = 1;
                
                return true;
            }
            return false;
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// ============================================
// CREAR PARTÍCULAS FLOTANTES EN DOM
// ============================================
function createFloatingParticles() {
    const container = document.getElementById('floatingParticles');
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 5 + 8) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 15000);
    }, 1000);
}

// ============================================
// FUNCIÓN DEL BOTÓN SECRETO
// ============================================
function revealSecret() {
    const secret = document.getElementById('secretMessage');
    const btn = document.getElementById('revealBtn');
    
    // Ocultar botón
    btn.style.display = 'none';
    
    // Mostrar mensaje con animación
    secret.style.display = 'block';
    secret.style.animation = 'popIn 0.5s ease-out';
    
    // Opcional: hacer desaparecer después de 8 segundos
    setTimeout(() => {
        secret.style.animation = 'popIn 0.5s ease-out reverse';
        setTimeout(() => {
            secret.style.display = 'none';
            btn.style.display = 'block';
        }, 500);
    }, 8000);
}

// Agregar animación popIn al CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes popIn {
        from { 
            opacity: 0; 
            transform: translateX(-50%) scale(0.8); 
        }
        to { 
            opacity: 1; 
            transform: translateX(-50%) scale(1); 
        }
    }
`;
document.head.appendChild(style);

// ============================================
// INICIALIZACIÓN
// ============================================
window.addEventListener('load', () => {
    // Iniciar sistemas
    new Starfield();
    new ParticleSystem();
    createFloatingParticles();
    
    // Efecto de aparición secuencial del ramo
    const bouquet = document.querySelector('.bouquet-container');
    bouquet.style.opacity = '0';
    bouquet.style.transform = 'translateX(-50%) translateY(50px)';
    
    setTimeout(() => {
        bouquet.style.transition = 'all 3s cubic-bezier(0.4, 0, 0.2, 1)';
        bouquet.style.opacity = '1';
        bouquet.style.transform = 'translateX(-50%) translateY(0)';
    }, 500);
    
    // Efecto de brillo especial periódico
    setInterval(() => {
        const flowers = document.querySelectorAll('.flower-wrapper');
        flowers.forEach((flower, index) => {
            setTimeout(() => {
                flower.querySelector('.flower').style.filter = 'brightness(1.3)';
                setTimeout(() => {
                    flower.querySelector('.flower').style.filter = 'brightness(1)';
                }, 300);
            }, index * 100);
        });
    }, 8000);
});