document.write('<style>.js-reveal-lines, .js-fade-up, .authority-card, .service-card, .deliverable-card, .case-card, .process-step, .gallery-item, .proof-card, .institutional-media, .counters-row { visibility: hidden; opacity: 0; }</style>');

document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // ----------------------------------------
    // INTRO PRELOADER TIMELINE
    // ----------------------------------------
    document.body.style.overflow = "hidden"; // Trava o scroll durante a intro

    let introReady = false;
    let siteLoaded = false;

    function revealSite() {
        if (!introReady || !siteLoaded) return;

        gsap.to('#intro-preloader', {
            opacity: 0,
            duration: 1.8,
            ease: 'power2.inOut',
            onComplete: () => {
                document.getElementById('intro-preloader').style.display = 'none';
                document.body.style.overflow = ""; // Destrava o scroll
            }
        });
    }

    const textEl = document.querySelector('.intro-text');
    let textWidth = 140; // fallback
    if (textEl) {
        textEl.style.display = 'inline-block';
        textWidth = textEl.scrollWidth;
        if (textWidth === 0) textWidth = 140;
    }

    const introTl = gsap.timeline();
    introTl.to('.intro-text-mask', {
        width: textWidth + 'px',
        marginLeft: '1rem',
        duration: 1.4,
        ease: 'power3.inOut'
    }, "+=0.6")
        .from('.intro-text', {
            x: -40,
            opacity: 0,
            duration: 1.2,
            ease: 'power3.out'
        }, "<0.2")
        .to('.intro-wipe', {
            scaleY: 1,
            transformOrigin: 'bottom',
            duration: 1.2,
            ease: 'power4.inOut',
            onComplete: () => {
                gsap.set('.intro-content', { opacity: 0 });
                introReady = true;
                revealSite();
            }
        }, "+=0.8");

    const hero = document.getElementById("hero");
    const canvas = document.getElementById("hero-canvas");
    const ctx = canvas.getContext("2d", { alpha: false });

    const sceneCopies = Array.from(document.querySelectorAll(".scene-copy"));
    const dronePoint = document.getElementById("drone-point");

    const scrimLeft = document.getElementById("scrim-left");
    const scrimRight = document.getElementById("scrim-right");

    const statusTitle = document.querySelector("[data-status-title]");
    const sceneIndicator = document.querySelector("[data-scene-indicator]");
    const modeIndicator = document.querySelector("[data-mode-indicator]");

    const droneTitle = document.querySelector("[data-drone-title]");
    const droneAlt = document.querySelector("[data-drone-alt]");
    const droneSpeed = document.querySelector("[data-drone-speed]");

    const featureLabel = document.querySelector("[data-feature-label]");
    const featureTitle = document.querySelector("[data-feature-title]");
    const featureDescription = document.querySelector("[data-feature-description]");

    const previewThumb = document.querySelector(".preview-thumb");

    // =========================
    // CONFIG DOS FRAMES
    // =========================
    // Mantém assim se as pastas estiverem na raiz do projeto:
    // /0-1
    // /1-2
    // /2-3
    // /3-4
    //
    // Se algum nome estiver diferente, ajusta só aqui.
    const SEGMENTS = [
        {
            folder: "0-1",
            prefix:
                "Firefly Generate a realistic aerial drone transition from image A to image B.__The shot begins locke_",
            count: 60,
            ext: ".jpg",
        },
        {
            folder: "1-2",
            prefix: "1-2_",
            count: 60,
            ext: ".jpg",
        },
        {
            folder: "2-3",
            prefix: "2-3_",
            count: 60,
            ext: ".jpg",
        },
        {
            folder: "3-4",
            prefix: "3-4_",
            count: 60,
            ext: ".jpg",
        },
    ];

    // =========================
    // CENAS / PONTOS DA JORNADA
    // =========================
    const SCENES = [
        {
            progress: 0.0,
            point: { x: 31, y: 60 },
            statusTitle: "Captação ativa",
            sceneIndicator: "01 / 05",
            mode: "Eventos",
            featureLabel: "EVENTOS • FESTAS",
            featureTitle: "Filmagens aéreas que abrem o evento com impacto.",
            featureDescription:
                "A primeira impressão já começa do alto, com escala, emoção e entrada cinematográfica.",
            preview: "0-1/Firefly Generate a realistic aerial drone transition from image A to image B.__The shot begins locke_045.jpg",
            alt: 180,
            speed: 36,
        },
        {
            progress: 0.25,
            point: { x: 46, y: 61 },
            statusTitle: "Narrativa em movimento",
            sceneIndicator: "02 / 05",
            mode: "Festas",
            featureLabel: "ENERGIA • MOVIMENTO",
            featureTitle: "A câmera acompanha a atmosfera e o ritmo da cena.",
            featureDescription:
                "O voo deixa de ser só bonito e começa a contar a história do público, do espaço e da experiência.",
            preview: "1-2/1-2_035.jpg",
            alt: 168,
            speed: 34,
        },
        {
            progress: 0.5,
            point: { x: 58, y: 56 },
            statusTitle: "Leitura aérea ampliada",
            sceneIndicator: "03 / 05",
            mode: "Rodovias",
            featureLabel: "RODOVIAS • OBRAS • INFRA",
            featureTitle: "Mais visão para registrar espaços que o solo não alcança.",
            featureDescription:
                "Filmagens aéreas para rodovias, obras e grandes áreas com contexto visual e leitura de escala.",
            preview: "2-3/2-3_034.jpg",
            alt: 154,
            speed: 31,
        },
        {
            progress: 0.75,
            point: { x: 30, y: 50 },
            statusTitle: "Produção premium",
            sceneIndicator: "04 / 05",
            mode: "Marcas",
            featureLabel: "MARCAS • LANÇAMENTOS",
            featureTitle: "Imagens que valorizam campanhas e produções especiais.",
            featureDescription:
                "Uma linguagem aérea mais elegante para marcas, ativações, institucionais e peças visuais de alto impacto.",
            preview: "3-4/3-4_030.jpg",
            alt: 142,
            speed: 29,
        },
        {
            progress: 1.0,
            point: { x: 77, y: 41 },
            statusTitle: "Operação pronta",
            sceneIndicator: "05 / 05",
            mode: "Orçamento",
            featureLabel: "EVENTOS • FESTAS • RODOVIAS",
            featureTitle: "Sua história vista do alto, com direção e acabamento profissional.",
            featureDescription:
                "Uma operação pensada para captar movimento, escala e emoção com segurança e linguagem cinematográfica.",
            preview: "3-4/3-4_055.jpg",
            alt: 128,
            speed: 27,
        },
    ];

    const playhead = { frame: 0 };
    let frames = [];
    let totalFrames = 0;
    let lastRenderedFrame = -1;
    let activeSceneIndex = -1;
    let rafPending = false;

    // =========================
    // HELPERS
    // =========================
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const lerp = (a, b, t) => a + (b - a) * t;

    function pad(num) {
        return String(num).padStart(3, "0");
    }

    function buildFrameManifest() {
        const manifest = [];

        SEGMENTS.forEach((segment) => {
            for (let i = 0; i < segment.count; i++) {
                manifest.push({
                    src: `${segment.folder}/${segment.prefix}${pad(i)}${segment.ext}`,
                    segment: segment.folder,
                    index: i,
                });
            }
        });

        return manifest;
    }

    function loadImage(src) {
        return new Promise((resolve) => {
            const img = new Image();
            img.decoding = "async";

            img.onload = () => resolve({ ok: true, img, src });
            img.onerror = () => resolve({ ok: false, img: null, src });

            img.src = src;
        });
    }

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = hero.clientWidth;
        const height = hero.clientHeight;

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        requestRender();
    }

    function drawCoverImage(img) {
        if (!img) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const canvasWidth = canvas.width / dpr;
        const canvasHeight = canvas.height / dpr;

        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth;
        let drawHeight;
        let x;
        let y;

        if (imgRatio > canvasRatio) {
            drawHeight = canvasHeight;
            drawWidth = drawHeight * imgRatio;
            x = (canvasWidth - drawWidth) / 2;
            y = 0;
        } else {
            drawWidth = canvasWidth;
            drawHeight = drawWidth / imgRatio;
            x = 0;
            y = (canvasHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(img, x, y, drawWidth, drawHeight);
    }

    function renderFrame(frameValue) {
        if (!frames.length) return;

        const frameIndex = clamp(Math.round(frameValue), 0, totalFrames - 1);

        if (frameIndex === lastRenderedFrame) return;

        const img = frames[frameIndex];
        if (!img || !img.complete || !img.naturalWidth) return;

        drawCoverImage(img);
        lastRenderedFrame = frameIndex;
    }

    function requestRender() {
        if (rafPending) return;

        rafPending = true;
        requestAnimationFrame(() => {
            rafPending = false;
            renderFrame(playhead.frame);
        });
    }

    function getInterpolatedSceneState(progress) {
        const p = clamp(progress, 0, 1);

        let from = SCENES[0];
        let to = SCENES[SCENES.length - 1];

        for (let i = 0; i < SCENES.length - 1; i++) {
            const current = SCENES[i];
            const next = SCENES[i + 1];

            if (p >= current.progress && p <= next.progress) {
                from = current;
                to = next;
                break;
            }
        }

        const localRange = Math.max(to.progress - from.progress, 0.0001);
        const t = clamp((p - from.progress) / localRange, 0, 1);

        return {
            pointX: lerp(from.point.x, to.point.x, t),
            pointY: lerp(from.point.y, to.point.y, t),
            alt: lerp(from.alt, to.alt, t),
            speed: lerp(from.speed, to.speed, t),
        };
    }

    function getActiveSceneIndex(progress) {
        let closestIndex = 0;
        let smallestDistance = Infinity;

        SCENES.forEach((scene, index) => {
            const dist = Math.abs(progress - scene.progress);
            if (dist < smallestDistance) {
                smallestDistance = dist;
                closestIndex = index;
            }
        });

        return closestIndex;
    }

    function updateDronePosition(progress) {
        const state = getInterpolatedSceneState(progress);

        dronePoint.style.left = `${state.pointX}%`;
        dronePoint.style.top = `${state.pointY}%`;

        droneAlt.textContent = `Alt: ${state.alt.toFixed(1)} m`;
        droneSpeed.textContent = `Spd: ${state.speed.toFixed(1)} km/h`;
    }

    function updateSceneContent(sceneIndex) {
        if (sceneIndex === activeSceneIndex) return;

        activeSceneIndex = sceneIndex;
        const scene = SCENES[sceneIndex];

        sceneCopies.forEach((item) => {
            const isActive = Number(item.dataset.scene) === sceneIndex;
            item.classList.toggle("is-active", isActive);

            if (isActive) {
                if (item.classList.contains("scene-copy-right")) {
                    if (scrimLeft) scrimLeft.style.opacity = "0";
                    if (scrimRight) scrimRight.style.opacity = "1";
                } else {
                    if (scrimLeft) scrimLeft.style.opacity = "1";
                    if (scrimRight) scrimRight.style.opacity = "0";
                }
            }
        });

        if (statusTitle) statusTitle.textContent = scene.statusTitle;
        if (sceneIndicator) sceneIndicator.textContent = scene.sceneIndicator;
        if (modeIndicator) modeIndicator.textContent = scene.mode;

        if (droneTitle) droneTitle.textContent = "ALPHA-T";

        if (featureLabel) featureLabel.textContent = scene.featureLabel;
        if (featureTitle) featureTitle.textContent = scene.featureTitle;
        if (featureDescription) featureDescription.textContent = scene.featureDescription;

        if (previewThumb && scene.preview) {
            previewThumb.src = scene.preview;
        }
    }

    function updateUI(progress) {
        updateDronePosition(progress);
        updateSceneContent(getActiveSceneIndex(progress));
    }

    function initScrollSequence() {
        const scrollDistance = Math.max(4200, totalFrames * 18);

        gsap.to(playhead, {
            frame: totalFrames - 1,
            ease: "none",
            onUpdate: () => {
                const progress = totalFrames > 1 ? playhead.frame / (totalFrames - 1) : 0;
                requestRender();
                updateUI(progress);
            },
            scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: `+=${scrollDistance}`,
                pin: true,
                scrub: 0.9,
                invalidateOnRefresh: true,
                anticipatePin: 1,
            },
        });
    }

    async function init() {
        const manifest = buildFrameManifest();

        frames = new Array(manifest.length).fill(null);
        totalFrames = manifest.length;

        // carrega primeira imagem o mais rápido possível
        const firstResult = await loadImage(manifest[0].src);
        if (firstResult.ok) {
            frames[0] = firstResult.img;
        }

        resizeCanvas();
        renderFrame(0);

        // carrega o resto no background para não travar a tela preta
        manifest.slice(1).forEach((item, index) => {
            loadImage(item.src).then(res => {
                if (res.ok) {
                    frames[index + 1] = res.img;
                }
            });
        });

        if (!totalFrames) {
            console.error("Nenhum frame foi carregado. Verifique os nomes das pastas e arquivos.");
            return;
        }

        try {
            updateUI(0);
            initScrollSequence();

            if (typeof window.initScrollAnimations === "function") {
                window.initScrollAnimations();
            }

            window.addEventListener("resize", gsap.utils.debounce(resizeCanvas, 150));
            ScrollTrigger.refresh();
        } catch (err) {
            console.error("Erro na inicializacao:", err);
        } finally {
            // Sinaliza que as imagens carregaram e libera a tela hero
            siteLoaded = true;
            revealSite();
        }
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        // fallback simples
        const fallback = new Image();
        fallback.onload = () => {
            resizeCanvas();
            drawCoverImage(fallback);
            updateUI(0);
            siteLoaded = true;
            revealSite();
        };
        fallback.src =
            "0-1/Firefly Generate a realistic aerial drone transition from image A to image B.__The shot begins locke_000.jpg";
    } else {
        init();
    }
});

document.addEventListener("DOMContentLoaded", () => {
    function getGap(track) {
        const styles = window.getComputedStyle(track);
        const gap = parseFloat(styles.columnGap || styles.gap || "0");
        return Number.isNaN(gap) ? 0 : gap;
    }

    function clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    function createCarousel(name, perViewResolver, autoPlayInterval = 0) {
        const viewport = document.querySelector(`[data-carousel="${name}"]`);
        const prevBtn = document.querySelector(`[data-carousel-prev="${name}"]`);
        const nextBtn = document.querySelector(`[data-carousel-next="${name}"]`);

        if (!viewport) return null;

        const track = viewport.querySelector(".carousel-track");
        const originalSlides = Array.from(track.children);
        const numOriginals = originalSlides.length;

        if (numOriginals === 0) return null;

        // Clona os slides duas vezes (uma para o final, outra para o começo) para criar o "Infinite Loop" fluido
        originalSlides.forEach(slide => {
            const clone = slide.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            track.appendChild(clone);
        });

        originalSlides.slice().reverse().forEach(slide => {
            const clone = slide.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            track.insertBefore(clone, track.firstChild);
        });

        const allSlides = Array.from(track.children);

        let currentIndex = numOriginals; // Começamos no meio, onde os slides reais iniciam
        let step = 0;
        let autoPlayTimer;
        let isTransitioning = false;
        let transitionTimeout;

        function getPerView() {
            return perViewResolver(window.innerWidth);
        }

        function updateMetrics() {
            const perView = getPerView();
            const gap = getGap(track);
            const firstSlide = allSlides[0];

            if (!firstSlide) return;

            const slideWidth = firstSlide.getBoundingClientRect().width;
            step = slideWidth + gap;

            track.style.transition = 'none';
            update(false);
            void track.offsetWidth; // Força re-render
        }

        function onTransitionEnd() {
            isTransitioning = false;
            // Checa os limites mágicos: se saímos do bloco do meio, teletransportamos de volta
            if (currentIndex >= numOriginals * 2) {
                currentIndex = currentIndex - numOriginals;
                update(false);
            } else if (currentIndex < numOriginals) {
                currentIndex = currentIndex + numOriginals;
                update(false);
            }
        }

        function update(animate = true) {
            const x = -(currentIndex * step);
            if (animate) {
                track.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
            } else {
                track.style.transition = 'none';
            }
            track.style.transform = `translate3d(${x}px, 0, 0)`;

            if (animate) {
                clearTimeout(transitionTimeout);
                transitionTimeout = setTimeout(onTransitionEnd, 550);
            }
        }

        function goTo(index) {
            if (isTransitioning) return;
            currentIndex = index;
            isTransitioning = true;
            update(true);
        }

        function next() {
            if (isTransitioning) return;
            goTo(currentIndex + 1);
        }

        function prev() {
            if (isTransitioning) return;
            goTo(currentIndex - 1);
        }

        let isGlobalPaused = false;
        window.addEventListener('pauseCarousels', () => {
            isGlobalPaused = true;
            stopAutoPlay();
        });
        window.addEventListener('resumeCarousels', () => {
            isGlobalPaused = false;
            startAutoPlay();
        });

        function startAutoPlay() {
            if (autoPlayInterval > 0 && !isGlobalPaused) {
                stopAutoPlay();
                autoPlayTimer = setInterval(() => {
                    if (document.visibilityState === 'visible' && !isGlobalPaused) {
                        next();
                    }
                }, autoPlayInterval);
            }
        }

        function stopAutoPlay() {
            if (autoPlayTimer) clearInterval(autoPlayTimer);
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                prev();
                startAutoPlay();
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                next();
                startAutoPlay();
            });
        }

        if (autoPlayInterval > 0) {
            viewport.addEventListener("mouseenter", stopAutoPlay);
            viewport.addEventListener("mouseleave", startAutoPlay);
            startAutoPlay();
        }

        let resizeTimer;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(updateMetrics, 120);
        });

        // Retira os efeitos "desabilitado" garantidamente pois agora é infinito
        if (prevBtn) { prevBtn.disabled = false; prevBtn.classList.remove("is-disabled"); }
        if (nextBtn) { nextBtn.disabled = false; nextBtn.classList.remove("is-disabled"); }

        updateMetrics();

        return {
            next,
            prev,
            updateMetrics,
        };
    }

    // =========================
    // CARROSSEL DE SERVIÇOS
    // desktop: 3
    // tablet: 2
    // mobile: 1
    // =========================
    createCarousel("services", (width) => {
        if (width <= 720) return 1;
        if (width <= 1200) return 2;
        return 3;
    }, 4000); // 4 segundos de autoplay



    // =========================
    // SMOOTH SCROLL PARA ÂNCORAS
    // =========================
    const internalLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');

    internalLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});

// ============================================================
// PARTE 2 — ANIMAÇÕES DE SCROLL
// Contadores, stagger nos cards, scroll indicator, nav fade
// ============================================================

document.addEventListener("DOMContentLoaded", () => {

    // Aguarda GSAP + ScrollTrigger estarem disponíveis
    // (já registrados pelo bloco da hero acima)

    // ----------------------------------------
    // 1. INDICADOR DE SCROLL (seta pulsante)
    // ----------------------------------------
    const scrollIndicator = document.createElement("div");
    scrollIndicator.className = "scroll-indicator-widget";
    scrollIndicator.innerHTML = `
        <span class="si-label">scroll</span>
        <div class="si-arrow">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1v10M3 8l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
    `;
    const hero = document.getElementById("hero");
    if (hero) hero.appendChild(scrollIndicator);

    // some ao começar a scrollar
    window.addEventListener("scroll", () => {
        if (window.scrollY > 60) {
            scrollIndicator.style.opacity = "0";
            scrollIndicator.style.transform = "translateX(-50%) translateY(8px)";
        } else {
            scrollIndicator.style.opacity = "1";
            scrollIndicator.style.transform = "translateX(-50%) translateY(0)";
        }
    }, { passive: true });

    // ----------------------------------------
    // 2. NAV — efeito de fundo ao scrollar
    // ----------------------------------------
    const topNav = document.querySelector(".top-nav");
    if (topNav) {
        const onScroll = () => {
            if (window.scrollY > 80) {
                topNav.classList.add("nav-scrolled");
            } else {
                topNav.classList.remove("nav-scrolled");
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }

    // ----------------------------------------
    // 3. ANIMAÇÕES DE ENTRADA (MÁSCARA E CARDS)
    // ----------------------------------------
    window.initScrollAnimations = function () {
        if (typeof SplitType === 'undefined') {
            console.warn("SplitType is not defined. Fallback without line split animations.");
            // Restaura a opacidade caso SplitType não exista, para o texto não sumir
            gsap.set(".js-reveal-lines", { autoAlpha: 1 });
            return;
        }

        // Masked Line Reveal para títulos
        gsap.utils.toArray(".js-reveal-lines").forEach((el) => {
            const split = new SplitType(el, { types: "lines" });
            split.lines.forEach((line) => {
                const wrapper = document.createElement("div");
                wrapper.style.overflow = "hidden";
                wrapper.style.display = "block";
                wrapper.style.verticalAlign = "top";
                // Adiciona um pequeno respiro para não cortar letras grandes (p, ç, g)
                wrapper.style.padding = "0.15em 0";
                wrapper.style.margin = "-0.15em 0";
                line.parentNode.insertBefore(wrapper, line);
                wrapper.appendChild(line);
            });

            // Restaura a visibilidade do elemento pai que estava escondido pelo CSS inicial
            gsap.set(el, { autoAlpha: 1 });

            gsap.fromTo(split.lines,
                { yPercent: 120, autoAlpha: 0 },
                {
                    scrollTrigger: { trigger: el, start: "top 85%", once: true },
                    yPercent: 0,
                    autoAlpha: 1,
                    duration: 1.4, // Mais lento
                    stagger: 0.2, // Stagger maior
                    ease: "power3.out",
                }
            );
        });

        // Coleta TODOS os elementos que precisam animar
        const fadeElements = gsap.utils.toArray(".js-fade-up, .authority-card, .service-card, .deliverable-card, .case-card, .process-step, .gallery-item, .proof-card, .institutional-media, .counters-row");

        // Garante que TODOS os elementos que ficaram escondidos fiquem visíveis caso não fossem animados individualmente
        fadeElements.forEach(el => gsap.set(el, { autoAlpha: 1 }));

        // Animando os cards com stagger manual agrupado pelos containers
        const staggerGroups = [
            { parent: ".authority-cards", items: ".authority-card", y: 50 },
            { parent: ".deliverables-grid", items: ".deliverable-card", y: 40 },
            { parent: ".proof-grid", items: ".proof-card", y: 40 },
            { parent: ".process-grid", items: ".process-step", x: -30, y: 0 },
            { parent: ".gallery-grid", items: ".gallery-item", scale: 0.94, y: 0 }
        ];

        staggerGroups.forEach(group => {
            if (!document.querySelector(group.parent)) return;
            gsap.fromTo(group.items,
                { y: group.y || 0, x: group.x || 0, scale: group.scale || 1, autoAlpha: 0 },
                {
                    scrollTrigger: { trigger: group.parent, start: "top 85%", once: true },
                    y: 0, x: 0, scale: 1, autoAlpha: 1,
                    duration: 1.4, // Mais lento
                    stagger: 0.2, // Mais lento
                    ease: "power3.out"
                }
            );
        });

        // Fade-up para os itens avulsos
        fadeElements.forEach((el) => {
            // Se for card de grid, já foi animado acima
            if (el.classList.contains("authority-card") || el.classList.contains("deliverable-card") ||
                el.classList.contains("proof-card") || el.classList.contains("process-step") ||
                el.classList.contains("gallery-item")) {
                return;
            }

            // Anima os avulsos
            // Se estiverem dentro de um card, só dão um fade bem suave para acompanhar o pai e não bugar a subida
            const insideCard = el.closest(".authority-card, .deliverable-card, .proof-card, .process-step, .gallery-item");

            gsap.fromTo(el,
                { y: insideCard ? 0 : 30, autoAlpha: 0 },
                {
                    scrollTrigger: { trigger: el, start: "top 85%", once: true },
                    y: 0, autoAlpha: 1,
                    duration: 1.4,
                    ease: "power3.out"
                }
            );
        });

        ScrollTrigger.refresh();
    };

    // ----------------------------------------
    // 4. CONTADORES ANIMADOS
    // ----------------------------------------

    // Injeta a seção de contadores dentro da authority-section
    const authorityGrid = document.querySelector(".authority-grid");
    if (authorityGrid) {
        const countersEl = document.createElement("div");
        countersEl.className = "counters-row";
        countersEl.innerHTML = `
            <div class="counter-item" data-target="180" data-suffix="+">
                <span class="counter-number">0</span>
                <span class="counter-label">Projetos realizados</span>
            </div>
            <div class="counter-item" data-target="4.9" data-suffix="" data-decimals="1">
                <span class="counter-number">0</span>
                <span class="counter-label">Avaliação média</span>
            </div>
            <div class="counter-item" data-target="5" data-suffix="+ anos">
                <span class="counter-number">0</span>
                <span class="counter-label">De experiência</span>
            </div>
            <div class="counter-item" data-target="100" data-suffix="%">
                <span class="counter-number">0</span>
                <span class="counter-label">Clientes satisfeitos</span>
            </div>
        `;
        // insere antes dos authority-cards
        const authorityCards = authorityGrid.querySelector(".authority-cards");
        if (authorityCards) {
            authorityGrid.insertBefore(countersEl, authorityCards);
        } else {
            authorityGrid.appendChild(countersEl);
        }

        // Dispara contadores ao entrar na viewport
        ScrollTrigger.create({
            trigger: countersEl,
            start: "top 80%",
            once: true,
            onEnter: () => {
                document.querySelectorAll(".counter-item").forEach((item) => {
                    const target = parseFloat(item.dataset.target);
                    const suffix = item.dataset.suffix || "";
                    const decimals = parseInt(item.dataset.decimals || "0");
                    const numEl = item.querySelector(".counter-number");

                    gsap.to({ val: 0 }, {
                        val: target,
                        duration: 2,
                        ease: "power2.out",
                        onUpdate: function () {
                            const current = this.targets()[0].val;
                            numEl.textContent = decimals > 0
                                ? current.toFixed(decimals) + suffix
                                : Math.round(current) + suffix;
                        },
                    });
                });
            },
        });
    }

    // ----------------------------------------
    // 5. PARALLAX SUAVE NAS IMAGENS
    // ----------------------------------------
    gsap.utils.toArray(".gallery-item img").forEach((img) => {
        gsap.to(img, {
            yPercent: -8,
            ease: "none",
            scrollTrigger: {
                trigger: img.closest(".gallery-item"),
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
        });
    });

    // Parallax na imagem institucional
    const instImg = document.querySelector(".institutional-media img");
    if (instImg) {
        gsap.to(instImg, {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
                trigger: ".institutional-media",
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
        });
    }

    // ----------------------------------------
    // 6. LINHA DO PROCESSO — animação sequencial
    // ----------------------------------------
    const processSection = document.querySelector(".process-section");
    const stepsLine = gsap.utils.toArray(".process-step");
    const circles = gsap.utils.toArray(".process-circle-path");
    const numbers = gsap.utils.toArray(".process-number");
    const lineFill = document.querySelector(".process-line-fill");

    if (processSection && stepsLine.length) {
        // Inicializa stroke e escala da linha
        gsap.set(circles, { strokeDasharray: 145, strokeDashoffset: 145 });
        if (lineFill) gsap.set(lineFill, { scaleX: 0 });

        const tlProcess = gsap.timeline({
            repeat: -1,
            repeatDelay: 1.5, // Pausa de 1.5s antes de reiniciar a animação
            scrollTrigger: {
                trigger: ".process-grid",
                start: "top 75%",
            }
        });

        // Configuração de cores
        const orangePulse = "rgba(234, 54, 26, 0.2)";
        const orangeSolid = "#ea361a";

        stepsLine.forEach((step, i) => {
            // 1. Círculo gira em volta
            tlProcess.to(circles[i], {
                strokeDashoffset: 0,
                duration: 0.6,
                ease: "power2.inOut"
            });

            // 2. Fica laranja pulsante
            tlProcess.to(numbers[i], {
                backgroundColor: orangeSolid,
                color: "#ffffff",
                boxShadow: `0 0 0 6px ${orangePulse}, 0 0 20px rgba(234, 54, 26, 0.4)`,
                duration: 0.3
            }, "-=0.2"); // Começa um pouco antes do círculo terminar

            // 3. Linha segue reto para o próximo
            if (i < stepsLine.length - 1 && lineFill) {
                const targetScale = (i + 1) / (stepsLine.length - 1);
                tlProcess.to(lineFill, {
                    scaleX: targetScale,
                    duration: 0.5,
                    ease: "power1.inOut"
                }, "-=0.1");
            }
        });
    }

});

(function () {
    function initDroneCursor() {
        const cursor = document.getElementById("droneCursor");
        const finePointer = window.matchMedia("(pointer: fine)").matches;

        if (!cursor || !finePointer) return;

        document.documentElement.classList.add("drone-cursor-enabled");

        let mouseX = -100;
        let mouseY = -100;
        let currentX = -100;
        let currentY = -100;
        let rafId = null;

        const hoverTargets = document.querySelectorAll(
            "a, button, .btn-primary, .btn-secondary, .btn-ghost, .service-card, .case-card, .gallery-item, .carousel-nav"
        );

        function animate() {
            currentX += (mouseX - currentX) * 0.18;
            currentY += (mouseY - currentY) * 0.18;

            cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
            rafId = requestAnimationFrame(animate);
        }

        function show() {
            cursor.classList.add("is-visible");
        }

        function hide() {
            cursor.classList.remove("is-visible");
            cursor.classList.remove("is-hover");
        }

        const hero = document.getElementById("hero");

        window.addEventListener("mousemove", (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;

            if (hero && hero.contains(event.target)) {
                show();
            } else {
                hide();
            }
        });

        if (hero) {
            hero.addEventListener("mouseleave", hide);
        }

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) hide();
        });

        hoverTargets.forEach((el) => {
            el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
            el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
        });

        document.querySelectorAll("input, textarea, select, [contenteditable='true']").forEach((el) => {
            el.addEventListener("mouseenter", () => {
                document.documentElement.classList.remove("drone-cursor-enabled");
                hide();
            });

            el.addEventListener("mouseleave", () => {
                document.documentElement.classList.add("drone-cursor-enabled");
            });
        });

        animate();

        window.addEventListener("beforeunload", () => {
            if (rafId) cancelAnimationFrame(rafId);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initDroneCursor);
    } else {
        initDroneCursor();
    }
})();

// ==========================================
// SERVICE MODAL CONTROLLER
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('service-modal');
    if (!modal) return;

    const modalGallery = document.getElementById('modal-gallery');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalList = document.getElementById('modal-list');
    const closeBtns = document.querySelectorAll('[data-modal-close]');
    const expandBtns = document.querySelectorAll('.btn-expand');

    // ================== LIGHTBOX LOGIC ==================
    const lbBackdrop = document.getElementById('lb-backdrop');
    const lbImg = document.getElementById('lb-img');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');
    const lbCloseBtn = document.getElementById('lb-close');
    const lbCounter = document.getElementById('lb-counter');

    let currentGalleryImages = [];
    let currentImageIndex = 0;

    function updateLightbox() {
        if (currentGalleryImages.length === 0) return;

        lbImg.classList.remove('is-loaded');

        setTimeout(() => {
            lbImg.src = currentGalleryImages[currentImageIndex];
            lbCounter.textContent = `${currentImageIndex + 1} / ${currentGalleryImages.length}`;

            lbPrev.disabled = currentImageIndex === 0;
            lbNext.disabled = currentImageIndex === currentGalleryImages.length - 1;

            lbImg.onload = () => lbImg.classList.add('is-loaded');
        }, 150);
    }

    function openLightbox(images, startIndex) {
        currentGalleryImages = images;
        currentImageIndex = startIndex;

        lbBackdrop.removeAttribute('hidden');
        // Force reflow
        void lbBackdrop.offsetWidth;
        lbBackdrop.classList.add('is-open');
        lbBackdrop.setAttribute('aria-hidden', 'false');

        updateLightbox();
    }

    function closeLightbox() {
        lbBackdrop.classList.remove('is-open');
        lbBackdrop.setAttribute('aria-hidden', 'true');
        setTimeout(() => {
            lbBackdrop.setAttribute('hidden', '');
            lbImg.src = '';
            lbImg.classList.remove('is-loaded');
        }, 300);
    }

    lbPrev?.addEventListener('click', () => {
        if (currentImageIndex > 0) {
            currentImageIndex--;
            updateLightbox();
        }
    });

    lbNext?.addEventListener('click', () => {
        if (currentImageIndex < currentGalleryImages.length - 1) {
            currentImageIndex++;
            updateLightbox();
        }
    });

    lbCloseBtn?.addEventListener('click', closeLightbox);
    lbBackdrop?.addEventListener('click', (e) => {
        if (e.target === lbBackdrop || e.target.closest('.lb-img-wrap') && e.target !== lbImg) closeLightbox();
    });

    // ================== MODAL LOGIC ==================
    function openModal(dataTemplate) {
        if (!dataTemplate) return;

        const content = dataTemplate.content || dataTemplate;
        const galleryEl = content.querySelector('.modal-data-gallery');
        const titleEl = content.querySelector('.modal-data-title');
        const descEl = content.querySelector('.modal-data-desc');
        const listEl = content.querySelector('.modal-data-list');

        if (galleryEl) {
            modalGallery.innerHTML = '';
            const images = Array.from(galleryEl.querySelectorAll('img'));
            const imageUrls = images.map(img => img.src);

            images.forEach((img, index) => {
                const wrap = document.createElement('div');
                wrap.className = 'modal-img-wrap';

                const clonedImg = img.cloneNode();
                wrap.appendChild(clonedImg);

                const icon = document.createElement('div');
                icon.className = 'expand-icon';
                icon.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>`;
                wrap.appendChild(icon);

                wrap.addEventListener('click', () => {
                    openLightbox(imageUrls, index);
                });

                modalGallery.appendChild(wrap);
            });
        }

        if (titleEl) modalTitle.textContent = titleEl.textContent.trim();
        if (descEl) modalDesc.textContent = descEl.textContent.trim();
        if (listEl) modalList.innerHTML = listEl.innerHTML;

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        window.dispatchEvent(new Event('pauseCarousels'));
    }

    function closeModal() {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        window.dispatchEvent(new Event('resumeCarousels'));

        setTimeout(() => {
            if (!modal.classList.contains('is-open')) {
                modalGallery.innerHTML = '';
            }
        }, 400);
    }

    expandBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.currentTarget.closest('.service-card-body');
            const template = card.querySelector('.service-modal-data');
            openModal(template);
        });
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (lbBackdrop && lbBackdrop.classList.contains('is-open')) {
                closeLightbox();
            } else if (modal.classList.contains('is-open')) {
                closeModal();
            }
        }
    });

    // ============================================================
    // SIMULADOR DE ORÇAMENTO
    // ============================================================
    (function () {
        const state = { tipo: null, porte: null, urg: null };

        const steps = [
            document.getElementById('step0'),
            document.getElementById('step1'),
            document.getElementById('step2'),
        ];

        const ranges = {
            evento: { pequeno: [800, 1800], medio: [1800, 3500], grande: [3500, 7000], recorrente: [2500, 5000] },
            rodovia: { pequeno: [1200, 2500], medio: [2500, 5000], grande: [5000, 12000], recorrente: [3500, 8000] },
            marca: { pequeno: [1500, 3000], medio: [3000, 6000], grande: [6000, 15000], recorrente: [4000, 9000] },
            imovel: { pequeno: [700, 1500], medio: [1500, 3000], grande: [3000, 7000], recorrente: [2000, 4500] },
            especial: { pequeno: [2000, 4000], medio: [4000, 8000], grande: [8000, 18000], recorrente: [5000, 12000] },
            outro: { pequeno: [800, 2000], medio: [2000, 4500], grande: [4500, 10000], recorrente: [3000, 7000] },
        };

        const urgMult = { urgente: 1.25, normal: 1.0, flex: 0.9 };
        const tipoLabel = { evento: 'Evento', rodovia: 'Rodovia/Obra', marca: 'Marca', imovel: 'Imóvel', especial: 'Produção especial', outro: 'Projeto' };

        function fmt(n) {
            return 'R$\u202f' + Math.round(n).toLocaleString('pt-BR');
        }

        window.pick = function (key, el) {
            const grid = el.parentElement;
            grid.querySelectorAll('.opt').forEach(o => o.classList.remove('sel'));
            el.classList.add('sel');
            state[key] = el.dataset.val;
            updateSim();
        };

        function updateSim() {
            const cur = state.tipo ? (state.porte ? (state.urg ? 3 : 2) : 1) : 0;

            steps.forEach((s, i) => {
                if (!s) return;
                s.style.display = i === cur ? 'block' : 'none';
            });

            const dotIds = ['d0', 'd1', 'd2'];
            dotIds.forEach((id, i) => {
                const d = document.getElementById(id);
                if (d) d.classList.toggle('done', i < cur);
            });

            const labels = ['Passo 1 de 3', 'Passo 2 de 3', 'Passo 3 de 3', 'Estimativa pronta!'];
            const labelEl = document.getElementById('step-label');
            const resetBtn = document.getElementById('sim-reset');
            if (resetBtn) resetBtn.classList.toggle('visible', cur === 3);
            if (labelEl) labelEl.textContent = labels[cur];

            const result = document.getElementById('sim-result');
            const cta = document.getElementById('sim-cta');
            if (!result || !cta) return;

            if (state.tipo && state.porte && state.urg) {
                const [lo, hi] = ranges[state.tipo][state.porte];
                const m = urgMult[state.urg];
                const loF = lo * m;
                const hiF = hi * m;

                const urgTxt = state.urg === 'urgente'
                    ? ' (inclui urgência)'
                    : state.urg === 'flex'
                        ? ' (desconto planejamento)'
                        : '';

                result.style.borderColor = 'rgba(255,90,47,.42)';
                result.innerHTML =
                    '<div class="sim-result-range">' + fmt(loF) + ' – ' + fmt(hiF) + '</div>' +
                    '<div class="sim-result-desc">' + tipoLabel[state.tipo] + ' · porte ' + state.porte + urgTxt + '</div>' +
                    '<div class="sim-result-hint">Valores orientativos. O orçamento final depende de locação, edição e prazo.</div>';

                const msg = encodeURIComponent(
                    'Olá! Simulei no site e tenho interesse em orçamento.\n\n' +
                    '• Projeto: ' + tipoLabel[state.tipo] + '\n' +
                    '• Porte: ' + state.porte + '\n' +
                    '• Prazo: ' + state.urg + '\n' +
                    '• Estimativa: ' + fmt(loF) + ' – ' + fmt(hiF) + '\n\n' +
                    'Podemos conversar?'
                );

                cta.href = 'https://wa.me/5500000000000?text=' + msg;
                cta.classList.remove('sim-cta--disabled');
            } else {
                result.style.borderColor = 'rgba(255,90,47,.2)';
                const pendente = !state.tipo ? 'tipo do projeto' : !state.porte ? 'porte' : 'prazo';
                result.innerHTML = '<span class="sim-result-empty">Falta: ' + pendente + '</span>';
                cta.classList.add('sim-cta--disabled');
            }
        }

        window.resetSim = function () {
            state.tipo = null;
            state.porte = null;
            state.urg = null;
            document.querySelectorAll('.opt').forEach(o => o.classList.remove('sel'));
            updateSim();
        };

        updateSim();
    })();
});