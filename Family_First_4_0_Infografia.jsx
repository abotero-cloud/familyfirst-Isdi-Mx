import { useState } from "react";

const modules = [
  {
    id: 1,
    label: "MÓDULO 01",
    title: "La Torre de Control",
    desc: "Barreras técnicas de seguridad en dispositivos y redes",
    icon: "🛡️",
    color: "#118ab2",
    bg: "rgba(17,138,178,0.1)",
    border: "rgba(17,138,178,0.25)",
    tools: [
      { emoji: "📱", name: "Google Family Link", type: "Control Parental Nativo", desc: "Gestión de apps, tiempo de pantalla, filtros de contenido y localización GPS en dispositivos Android.", tags: ["Gratis", "Android"] },
      { emoji: "🍎", name: "Apple Screen Time", type: "Control Parental Nativo", desc: "Limitar tiempo de uso, restringir apps, filtrar contenido y gestionar compras en iOS y Mac.", tags: ["Gratis", "iOS / Mac"] },
      { emoji: "🌐", name: "OpenDNS / CleanBrowsing", type: "Filtrado a Nivel de Red", desc: "Filtrado DNS en el router: bloquea contenido adulto, malware y sitios peligrosos para toda la red del hogar.", tags: ["Gratis", "Router"] },
      { emoji: "📍", name: "Life360", type: "Geolocalización Familiar", desc: "Localización en tiempo real, geocercas inteligentes, alertas de llegada/salida y detección de accidentes.", tags: ["Freemium", "iOS", "Android"] },
      { emoji: "🔍", name: "Find My (Apple)", type: "Rastreo de Dispositivos", desc: "Localiza dispositivos Apple, comparte ubicación familiar y recibe alertas de llegada o salida.", tags: ["Gratis", "iOS / Mac"] },
      { emoji: "🔒", name: "Qustodio", type: "Suite de Protección Integral", desc: "Filtrado web avanzado, control por app, monitoreo de llamadas/SMS, reportes detallados y botón de pánico.", tags: ["Premium", "Multiplataforma"] },
    ],
  },
  {
    id: 2,
    label: "MÓDULO 02",
    title: "El Ecosistema Social",
    desc: "Salud mental, redes sociales y seguridad en videojuegos",
    icon: "🧠",
    color: "#7b2cbf",
    bg: "rgba(123,44,191,0.1)",
    border: "rgba(123,44,191,0.25)",
    tools: [
      { emoji: "🐶", name: "Bark", type: "Monitor de Redes Sociales", desc: "IA que monitorea +30 plataformas detectando ciberacoso, depresión, contenido sexual y violencia en mensajes.", tags: ["Premium", "iOS", "Android"] },
      { emoji: "⏰", name: "Digital Wellbeing", type: "Bienestar Digital (Google)", desc: "Estadísticas de uso por app, temporizadores de uso y modo descanso nocturno en Android.", tags: ["Gratis", "Android"] },
      { emoji: "🎮", name: "Roblox Controles Parentales", type: "Seguridad en Gaming", desc: "PIN parental, restricciones de chat, filtros por edad, bloqueo de contacto con desconocidos y control de compras.", tags: ["Integrado", "Multiplataforma"] },
      { emoji: "🕹️", name: "Xbox / PS / Nintendo Family", type: "Control de Consola", desc: "Límites de tiempo, filtros ESRB, gestión de compras, restricción de chat de voz y perfiles infantiles.", tags: ["Integrado", "Consolas"] },
      { emoji: "💰", name: "App Store / Google Play Family", type: "Control de Compras", desc: "Aprobación de descargas, prevención de gastos en Loot Boxes y bloqueo de compras in-app.", tags: ["Gratis", "iOS", "Android"] },
      { emoji: "🌿", name: "Canopy", type: "Filtrado Inteligente con IA", desc: "Detecta imágenes inapropiadas, sexting y contenido dañino en tiempo real antes de que llegue al menor.", tags: ["Premium", "iOS", "Android"] },
    ],
  },
  {
    id: 3,
    label: "MÓDULO 03",
    title: "Gestión de Crisis",
    desc: "Protocolos ante grooming, ciberacoso, sexting y fraudes",
    icon: "🚨",
    color: "#ef476f",
    bg: "rgba(239,71,111,0.1)",
    border: "rgba(239,71,111,0.25)",
    tools: [
      { emoji: "🛑", name: "Take It Down (NCMEC)", type: "Eliminación de Imágenes", desc: "Plataforma oficial para solicitar eliminación de imágenes íntimas de menores difundidas sin consentimiento.", tags: ["Gratis", "Web"] },
      { emoji: "🔐", name: "Norton Family", type: "Seguridad + Anti-Phishing", desc: "Filtrado web avanzado, alertas de phishing, supervisión de búsquedas, geofencing y reportes semanales.", tags: ["Premium", "Multiplataforma"] },
      { emoji: "🕵️", name: "Kaspersky Safe Kids", type: "Protección Integral", desc: "Filtros web, GPS en tiempo real, monitoreo de YouTube, alertas de batería y protección anti-phishing.", tags: ["Freemium", "iOS", "Android"] },
      { emoji: "📞", name: "Policía Cibernética MX: 088", type: "Línea de Emergencia", desc: "Línea nacional de la Guardia Nacional para reportar delitos digitales contra menores en México.", tags: ["Gratis", "México"] },
      { emoji: "🛡️", name: "Bitdefender Parental Control", type: "Anti-Malware + Control", desc: "Antivirus + control parental: monitorea actividad online, bloquea apps peligrosas y detecta herramientas de IA.", tags: ["Premium", "Multiplataforma"] },
      { emoji: "✉️", name: "Scamio (Bitdefender)", type: "Detector de Fraudes IA", desc: "Chatbot gratuito que analiza emails, SMS, links y anuncios sospechosos para detectar phishing y estafas.", tags: ["Gratis", "WhatsApp / Web"] },
    ],
  },
  {
    id: 4,
    label: "MÓDULO 04",
    title: "IA: Riesgos y Oportunidades",
    desc: "Deepfakes, prompt engineering e IA como herramienta educativa",
    icon: "🤖",
    color: "#f77f00",
    bg: "rgba(247,127,0,0.1)",
    border: "rgba(247,127,0,0.25)",
    tools: [
      { emoji: "🎓", name: "Khanmigo (Khan Academy)", type: "Tutor IA Educativo", desc: "Tutor personal con IA que guía el aprendizaje en matemáticas, ciencias y humanidades con enfoque socrático.", tags: ["Freemium", "Web"] },
      { emoji: "💬", name: "ChatGPT (OpenAI)", type: "Asistente IA", desc: "Prompts para tareas, investigación y creatividad. Configuraciones de seguridad y restricciones de edad.", tags: ["Freemium", "Web / App"] },
      { emoji: "🔎", name: "Reality Defender", type: "Detector de Deepfakes", desc: "Detecta deepfakes en video, audio e imágenes usando IA con alta precisión para proteger contra fraudes.", tags: ["Enterprise", "Web / API"] },
      { emoji: "🧪", name: "Hive Moderation", type: "Verificación de Contenido", desc: "Verifica si una imagen o texto fue generado por IA. Ideal para enseñar pensamiento crítico digital.", tags: ["Gratis", "Web"] },
      { emoji: "🗣️", name: "Palabra de Seguridad", type: "Protocolo Anti-Vishing", desc: "Palabra clave secreta entre padres e hijos para verificar identidad en llamadas de clonación de voz.", tags: ["Sin costo", "Analógico"] },
      { emoji: "🎨", name: "Claude / Midjourney", type: "IA Creativa Supervisada", desc: "Herramientas de IA generativa para ejercicios creativos padre-hijo: escritura, arte y exploración segura.", tags: ["Freemium", "Web"] },
    ],
  },
  {
    id: 5,
    label: "MÓDULO 05",
    title: "Gobernanza Familiar",
    desc: "Contratos digitales, confianza progresiva y hábitos saludables",
    icon: "🏠",
    color: "#06d6a0",
    bg: "rgba(6,214,160,0.1)",
    border: "rgba(6,214,160,0.25)",
    tools: [
      { emoji: "📋", name: "Contrato Digital Familiar", type: "Acuerdo Padre-Hijo", desc: "Plantilla editable: reglas de uso, horarios, consecuencias y compromisos digitales firmados en familia.", tags: ["Incluido", "Curso"] },
      { emoji: "📊", name: "Microsoft Family Safety", type: "Ecosistema Windows/Xbox", desc: "Control parental para Windows, Xbox y Edge: límites, filtros, reportes de actividad y localización.", tags: ["Gratis", "Windows / Xbox"] },
      { emoji: "⏱️", name: "FamilyTime", type: "Gestión de Tiempo", desc: "Límites diarios, pausas en horas de clase/comida/dormir, SOS y PickMeUp para emergencias.", tags: ["Freemium", "iOS", "Android"] },
      { emoji: "🔑", name: "1Password / Bitwarden", type: "Gestor de Contraseñas", desc: "Bóvedas familiares compartidas, contraseñas únicas, autenticación 2FA y protección contra reutilización.", tags: ["Freemium", "Multiplataforma"] },
      { emoji: "🌙", name: "Modo Focus / No Molestar", type: "Higiene Digital", desc: "Rutinas de desconexión nativas: silenciar notificaciones durante sueño, estudio y tiempo en familia.", tags: ["Integrado", "iOS", "Android"] },
      { emoji: "🌐", name: "Aura Family", type: "Protección de Identidad", desc: "Control parental + protección de identidad + antivirus + alertas de dark web para toda la familia.", tags: ["Premium", "Multiplataforma"] },
    ],
  },
];

const stats = [
  { num: "4+ hrs", label: "Promedio diario de un niño frente a pantallas" },
  { num: "8M", label: "Deepfakes proyectados en circulación" },
  { num: "70%", label: "De adolescentes han usado IA generativa" },
  { num: "1 de 6", label: "Jóvenes conoce a alguien afectado por deepfakes" },
];

const sosSteps = [
  { n: "01", title: "No borrar evidencia", desc: "Captura de pantalla con fecha y hora de chats, perfiles y URLs." },
  { n: "02", title: "Bloquear y reportar", desc: "Bloquea al agresor y reporta en la plataforma. No confrontar." },
  { n: "03", title: "Contactar autoridades", desc: "Policía Cibernética MX: 088. NCMEC: Take It Down." },
  { n: "04", title: "Apoyo emocional", desc: "Escuchar sin juzgar. Buscar apoyo psicológico profesional." },
  { n: "05", title: "Revisar y reforzar", desc: "Auditar controles, cambiar contraseñas, actualizar contrato." },
];

function TagBadge({ label }) {
  const isPaid = ["Premium", "Enterprise"].includes(label);
  const isFree = ["Gratis", "Integrado", "Sin costo", "Incluido"].includes(label);
  const bg = isFree ? "rgba(6,214,160,0.12)" : isPaid ? "rgba(255,209,102,0.12)" : "rgba(148,163,184,0.1)";
  const c = isFree ? "#06d6a0" : isPaid ? "#ffd166" : "#94a3b8";
  return (
    <span style={{ fontSize: 10, padding: "3px 8px", borderRadius: 99, background: bg, color: c, fontWeight: 700, letterSpacing: 0.4, whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
}

function ToolCard({ tool, color }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
        border: "1px solid " + (hovered ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.05)"),
        borderRadius: 14,
        padding: 20,
        transition: "all 0.3s",
        transform: hovered ? "translateY(-3px)" : "none",
        borderTop: hovered ? `2px solid ${color}` : "1px solid rgba(255,255,255,0.05)",
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <span style={{ fontSize: 28 }}>{tool.emoji}</span>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800, color: "#f0f4f8", letterSpacing: -0.3 }}>{tool.name}</div>
          <div style={{ fontSize: 10, fontWeight: 700, color, letterSpacing: 1, textTransform: "uppercase", marginTop: 1 }}>{tool.type}</div>
        </div>
      </div>
      <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.6, marginBottom: 12 }}>{tool.desc}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
        {tool.tags.map((t, i) => <TagBadge key={i} label={t} />)}
      </div>
    </div>
  );
}

export default function FamilyFirst() {
  const [activeModule, setActiveModule] = useState(null);

  return (
    <div style={{ background: "#0a0e1a", minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif", color: "#f0f4f8", overflow: "hidden" }}>
      {/* Grid background */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.012) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.012) 1px, transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />

      {/* Hero */}
      <div style={{ position: "relative", textAlign: "center", padding: "56px 20px 48px", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 600, height: 600, background: "radial-gradient(circle, rgba(6,214,160,0.12) 0%, transparent 70%)", top: -200, left: "50%", transform: "translateX(-50%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(6,214,160,0.08)", border: "1px solid rgba(6,214,160,0.2)", padding: "6px 18px", borderRadius: 99, fontSize: 11, fontWeight: 700, color: "#06d6a0", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 24 }}>
            <span style={{ width: 7, height: 7, background: "#06d6a0", borderRadius: "50%", display: "inline-block" }} />
            ISDI México · Programa 2025
          </div>
          <h1 style={{ fontSize: "clamp(36px, 8vw, 64px)", fontWeight: 900, letterSpacing: -2, lineHeight: 1.05, margin: "0 auto", maxWidth: 700 }}>
            Family First{" "}
            <span style={{ background: "linear-gradient(135deg, #06d6a0, #118ab2, #7b2cbf)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>4.0</span>
          </h1>
          <p style={{ fontSize: "clamp(14px, 2.5vw, 17px)", color: "#94a3b8", maxWidth: 520, margin: "20px auto 0", lineHeight: 1.7 }}>
            Arsenal completo de apps y herramientas para proteger a tu familia de los riesgos digitales: ciberacoso, grooming, deepfakes, adicción y fraudes.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 36, marginTop: 36, flexWrap: "wrap" }}>
            {[{ n: "30+", l: "Herramientas" }, { n: "5", l: "Módulos" }, { n: "20h", l: "Formación" }, { n: "6", l: "Semanas" }].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: "#06d6a0" }}>{s.n}</div>
                <div style={{ fontSize: 10, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, marginTop: 2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Threat Stats */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 16px" }}>
        <div style={{ background: "linear-gradient(135deg, rgba(239,71,111,0.07), rgba(247,127,0,0.04))", border: "1px solid rgba(239,71,111,0.15)", borderRadius: 16, padding: "28px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 20, textAlign: "center" }}>
          {stats.map((s, i) => (
            <div key={i}>
              <div style={{ fontSize: 24, fontWeight: 900, color: "#ef476f" }}>{s.num}</div>
              <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4, lineHeight: 1.4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Module Navigation */}
      <div style={{ maxWidth: 900, margin: "40px auto 0", padding: "0 16px" }}>
        <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, scrollbarWidth: "none" }}>
          <button
            onClick={() => setActiveModule(null)}
            style={{
              flexShrink: 0, padding: "10px 18px", borderRadius: 10, border: "1px solid",
              borderColor: activeModule === null ? "#06d6a0" : "rgba(255,255,255,0.08)",
              background: activeModule === null ? "rgba(6,214,160,0.1)" : "rgba(255,255,255,0.02)",
              color: activeModule === null ? "#06d6a0" : "#94a3b8",
              fontSize: 12, fontWeight: 700, cursor: "pointer", letterSpacing: 0.5, transition: "all 0.2s",
            }}
          >
            📋 Todos
          </button>
          {modules.map((m) => (
            <button
              key={m.id}
              onClick={() => setActiveModule(m.id === activeModule ? null : m.id)}
              style={{
                flexShrink: 0, padding: "10px 18px", borderRadius: 10, border: "1px solid",
                borderColor: activeModule === m.id ? m.color : "rgba(255,255,255,0.08)",
                background: activeModule === m.id ? m.bg : "rgba(255,255,255,0.02)",
                color: activeModule === m.id ? m.color : "#94a3b8",
                fontSize: 12, fontWeight: 700, cursor: "pointer", letterSpacing: 0.5, transition: "all 0.2s", whiteSpace: "nowrap",
              }}
            >
              {m.icon} {m.title}
            </button>
          ))}
        </div>
      </div>

      {/* Modules */}
      {modules
        .filter((m) => activeModule === null || activeModule === m.id)
        .map((mod) => (
          <div key={mod.id} style={{ maxWidth: 900, margin: "0 auto", padding: "40px 16px 0" }}>
            {/* Module header */}
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: mod.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
                {mod.icon}
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: mod.color, letterSpacing: 2, textTransform: "uppercase", fontFamily: "monospace" }}>{mod.label}</div>
                <div style={{ fontSize: "clamp(20px, 4vw, 28px)", fontWeight: 800, color: mod.color, letterSpacing: -0.5 }}>{mod.title}</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>{mod.desc}</div>
              </div>
            </div>
            {/* Tools grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
              {mod.tools.map((tool, i) => (
                <ToolCard key={i} tool={tool} color={mod.color} />
              ))}
            </div>
            {/* Divider */}
            <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)", marginTop: 40 }} />
          </div>
        ))}

      {/* SOS Protocol */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 16px 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "rgba(239,71,111,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>⚡</div>
          <div>
            <div style={{ fontSize: "clamp(20px, 4vw, 28px)", fontWeight: 800, color: "#ef476f", letterSpacing: -0.5 }}>Protocolo SOS Digital</div>
            <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>Pasos inmediatos ante una emergencia digital familiar</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12 }}>
          {sosSteps.map((s, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 12, padding: 20, textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 900, opacity: 0.08 }}>{s.n}</div>
              <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 6 }}>{s.title}</div>
              <div style={{ fontSize: 12, color: "#64748b", lineHeight: 1.5 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "56px 20px 48px", marginTop: 40, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ fontSize: 24, fontWeight: 900 }}>
          Family First{" "}
          <span style={{ background: "linear-gradient(135deg, #06d6a0, #118ab2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>4.0</span>
        </div>
        <p style={{ fontSize: 14, color: "#64748b", marginTop: 14, lineHeight: 1.7, maxWidth: 460, margin: "14px auto 0" }}>
          El mejor control parental no se instala en un teléfono, se construye con confianza, diálogo y educación digital.
        </p>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 20, padding: "8px 20px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 99, fontSize: 12, color: "#94a3b8", fontWeight: 600 }}>
          🎓 ISDI México · Liderazgo Parental Digital
        </div>
      </div>
    </div>
  );
}
