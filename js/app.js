// Navegación lateral
const menuItems = document.querySelectorAll('#menu li');
const sections = document.querySelectorAll('.hover-group');
const htmlCode = document.getElementById('html-code');
const cssCode = document.getElementById('css-code');

menuItems.forEach(item => {
  item.addEventListener('click', () => {
    sections.forEach(sec => sec.classList.remove('active'));
    menuItems.forEach(mi => mi.classList.remove('active'));

    item.classList.add('active');
    const targetSection = document.getElementById(item.dataset.section);
    if (targetSection) {
      targetSection.classList.add('active');
    }

    htmlCode.textContent = '';
    cssCode.textContent = '';
  });
});

// Función segura para leer reglas CSS del mismo origen (funciona en Live Server y GitHub Pages)
function obtenerReglasCSS(className) {
  const reglasEncontradas = [];

  for (const sheet of document.styleSheets) {
    // Permite hojas inline o archivos CSS alojados en el mismo dominio
    const esMismoOrigen = !sheet.href || sheet.href.startsWith(window.location.origin);
    if (!esMismoOrigen) continue;

    try {
      const rules = sheet.cssRules || sheet.rules;
      for (const rule of rules) {
        if (rule.selectorText && rule.selectorText.includes(`.${className}`)) {
          reglasEncontradas.push(rule.cssText);
        }
      }
    } catch (err) {
      console.warn(`No se pudo leer la hoja de estilos: ${sheet.href}`, err);
    }
  }

  return reglasEncontradas.join('\n\n');
}

// Mostrar código al hacer clic en una tarjeta
document.querySelectorAll('.hover-card').forEach(card => {
  card.addEventListener('click', () => {
    const className = [...card.classList].find(c => /^h[a-z]+-\d+$/.test(c));
    htmlCode.textContent = card.outerHTML.trim();

    if (!className) {
      cssCode.textContent = '/* No se detectó una clase de hover válida */';
      return;
    }

    const cssRules = obtenerReglasCSS(className);
    cssCode.textContent = cssRules || `/* No se encontró CSS para .${className} */`;
  });
});

// Botones de copiar código al portapapeles
document.querySelectorAll('.btn-copy').forEach(button => {
  button.addEventListener('click', async () => {
    const targetId = button.dataset.target;
    const codeElement = document.getElementById(targetId);
    const text = codeElement ? codeElement.textContent : '';

    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      const originalText = button.textContent;
      button.textContent = '¡Copiado!';
      setTimeout(() => {
        button.textContent = originalText;
      }, 1500);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  });
});
// Obtener regla de clase + su @keyframes asociado
function obtenerCSSKeyframe(animClass) {
  const resultado = [];
  const keyframesNecesarios = new Set();

  for (const sheet of document.styleSheets) {
    const esMismoOrigen = !sheet.href || sheet.href.startsWith(window.location.origin);
    if (!esMismoOrigen) continue;

    try {
      const rules = [...(sheet.cssRules || sheet.rules)];

      // 1. Buscar la regla .nombre-animacion
      for (const rule of rules) {
        if (rule.selectorText === `.${animClass}`) {
          resultado.push(rule.cssText);
          const animName = rule.style && rule.style.animationName;
          if (animName && animName !== 'none') {
            keyframesNecesarios.add(animName);
          }
        }
      }

      // 2. Buscar el bloque @keyframes correspondiente
      for (const rule of rules) {
        if (rule.type === CSSRule.KEYFRAMES_RULE && keyframesNecesarios.has(rule.name)) {
          resultado.unshift(rule.cssText);
        }
      }
    } catch (err) {
      console.warn(`No se pudo leer la hoja: ${sheet.href}`, err);
    }
  }

  return resultado.join('\n\n');
}

// Eventos para las tarjetas de Keyframes
document.querySelectorAll('.kf-card').forEach(card => {
  const animClass = card.dataset.anim;
  const demo = card.querySelector('.kf-demo');
  const replayBtn = card.querySelector('.btn-replay');

  // Reproducir animación al hacer clic en el botón
  replayBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    demo.classList.remove(animClass);
    void demo.offsetWidth; // Fuerza al navegador a reiniciar la animación
    demo.classList.add(animClass);
  });

  // Mostrar código HTML y CSS al hacer clic en la tarjeta
  card.addEventListener('click', () => {
    htmlCode.textContent = `<div class="nombreclase ${animClass}">\n  Tu contenido\n</div>`;
    const cssText = obtenerCSSKeyframe(animClass);
    cssCode.textContent = cssText || `/* No se encontró CSS para .${animClass} */`;
  });
});
// Eventos para tus tarjetas originales de Paletas (.cuadrado-paleta)
document.querySelectorAll('.cuadrado-paleta').forEach(card => {
  card.addEventListener('click', () => {
    const nombre = card.querySelector('b')?.textContent.trim() || 'Paleta';
    const infoRoot = card.querySelector('.info-paleta')?.textContent.trim() || '';

    htmlCode.textContent =
`<!-- Paleta: ${nombre} -->
<!-- Asegurate de incluir los <link> de Google Fonts en tu <head> -->`;

    cssCode.textContent = infoRoot || `/* Sin variables definidas para ${nombre} */`;
  });
});
// Copiar :root en las tarjetas del Zodíaco
document.querySelectorAll('#mis-signosz .btn-copiar').forEach(btn => {
  btn.addEventListener('click', async () => {
    const panel = btn.closest('.signo-panel');
    const pre = panel?.querySelector('pre');
    if (!pre) return;

    const texto = pre.textContent.trim();
    const signo = panel.querySelector('b')?.textContent.trim() || 'Signo';

    // También actualiza el visor lateral
    htmlCode.textContent = `<!-- Paleta Zodíaco: ${signo} -->`;
    cssCode.textContent = texto;

    try {
      await navigator.clipboard.writeText(texto);
      const original = btn.textContent;
      btn.textContent = '¡Copiado!';
      setTimeout(() => (btn.textContent = original), 1500);
    } catch (err) {
      console.error('Error al copiar:', err);
    }
  });
});
// Eventos para Fondos & Partículas (.ef-card)
document.querySelectorAll('.ef-card').forEach(card => {
  card.addEventListener('click', () => {
    const efClass = card.dataset.ef;
    if (!efClass) return;

    htmlCode.textContent = `<div class="${efClass}">\n  <!-- Tu contenido -->\n</div>`;

    const reglas = [];
    const keyframesNecesarios = new Set();

    for (const sheet of document.styleSheets) {
      const esMismoOrigen = !sheet.href || sheet.href.startsWith(window.location.origin);
      if (!esMismoOrigen) continue;

      try {
        const rules = [...(sheet.cssRules || sheet.rules)];
        for (const rule of rules) {
          if (rule.selectorText && rule.selectorText.includes(`.${efClass}`)) {
            reglas.push(rule.cssText);
            const animName = rule.style && rule.style.animationName;
            if (animName && animName !== 'none') keyframesNecesarios.add(animName);
          }
        }
        for (const rule of rules) {
          if (rule.type === CSSRule.KEYFRAMES_RULE && keyframesNecesarios.has(rule.name)) {
            reglas.push(rule.cssText);
          }
        }
      } catch (err) {
        console.warn(`No se pudo leer la hoja: ${sheet.href}`, err);
      }
    }

    cssCode.textContent = reglas.join('\n\n') || `/* No se encontró CSS para .${efClass} */`;
  });
});