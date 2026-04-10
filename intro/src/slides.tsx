import { Slide, Notes } from '@enriquefft/prez'

// Color palette - consistent academic theme
const bg = {
  dark: 'bg-slate-950',
  accent: 'bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950',
  highlight: 'bg-gradient-to-br from-indigo-900 to-violet-950',
  white: 'bg-white',
  warm: 'bg-gradient-to-br from-amber-50 to-orange-50',
}

const slides = (
  <>
    {/* ===== SLIDE 1: TITLE ===== */}
    <Slide>
      <div className={`flex flex-col items-center justify-center h-full ${bg.accent} text-white px-20`}>
        <p className="text-lg tracking-widest uppercase text-indigo-300 mb-8">
          Propuesta de Tesis — UTEC
        </p>
        <h1 className="text-5xl font-bold tracking-tight text-center leading-tight max-w-4xl">
          Misalignment Dynamics in<br />Multi-Agent LLM Systems
        </h1>
        <p className="mt-8 text-2xl text-white/50 italic">
          Cuando un agente miente, los demas le creen?
        </p>
        <div className="mt-16 text-lg text-white/40">
          Enrique Flores &middot; Abril 2026
        </div>
      </div>
      <Notes>
        Presentarme. Primera reunion con asesor.
        "Le mande la propuesta hace 2 semanas. Desde entonces formalice bastante mas el problema.
        Hoy quiero mostrarle donde estoy y recibir su feedback."
      </Notes>
    </Slide>

    {/* ===== SLIDE 2: THE PROBLEM ===== */}
    <Slide>
      <div className={`flex flex-col items-center justify-center h-full ${bg.dark} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-16 text-indigo-300">El Problema</h2>
        <div className="flex items-center gap-12 max-w-5xl">
          {/* Single agent - studied */}
          <div className="flex flex-col items-center gap-4 flex-1">
            <div className="w-24 h-24 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-4xl">
              🤖
            </div>
            <p className="text-xl text-emerald-400 font-semibold">Agente Individual</p>
            <p className="text-white/50 text-center">Sleeper Agents, Alignment Faking,<br/>Emergent Misalignment</p>
            <div className="px-4 py-2 bg-emerald-500/20 rounded-full text-emerald-300 text-sm font-medium">
              ESTUDIADO
            </div>
          </div>

          <div className="text-5xl text-white/20">→</div>

          {/* Multi agent - NOT studied */}
          <div className="flex flex-col items-center gap-4 flex-1">
            <div className="flex -space-x-4">
              <div className="w-20 h-20 rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center text-3xl z-30">
                🤖
              </div>
              <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center text-3xl z-20">
                🤖
              </div>
              <div className="w-20 h-20 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center text-3xl z-10">
                🤖
              </div>
            </div>
            <p className="text-xl text-red-400 font-semibold">Agentes Interactuando</p>
            <p className="text-white/50 text-center">Se propaga el misalignment<br/>entre agentes?</p>
            <div className="px-4 py-2 bg-red-500/20 rounded-full text-red-300 text-sm font-medium">
              NO ESTUDIADO
            </div>
          </div>
        </div>
      </div>
      <Notes>
        "Los sistemas multi-agente LLM se despliegan en produccion — code generation,
        automated research, enterprise workflows. Pero toda la investigacion de safety
        es single-agent. Nadie ha estudiado que pasa cuando interactuan."
      </Notes>
    </Slide>

    {/* ===== SLIDE 3: ANTHROPIC CONTEXT ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-12 text-indigo-300">Contexto: Safety Single-Agent</h2>
        <div className="space-y-8 max-w-4xl">
          <div className="flex items-start gap-6">
            <div className="w-2 h-2 rounded-full bg-amber-400 mt-3 shrink-0" />
            <div>
              <p className="text-2xl font-semibold">Sleeper Agents <span className="text-white/40 text-lg">(Hubinger et al., 2024)</span></p>
              <p className="text-white/50 text-lg mt-1">Modelos con backdoors mantienen decepcion a traves de safety training</p>
            </div>
          </div>
          <div className="flex items-start gap-6">
            <div className="w-2 h-2 rounded-full bg-amber-400 mt-3 shrink-0" />
            <div>
              <p className="text-2xl font-semibold">Alignment Faking <span className="text-white/40 text-lg">(Anthropic, 2024)</span></p>
              <p className="text-white/50 text-lg mt-1">Claude finge alineamiento sin ser entrenado para hacerlo</p>
            </div>
          </div>
          <div className="flex items-start gap-6">
            <div className="w-2 h-2 rounded-full bg-amber-400 mt-3 shrink-0" />
            <div>
              <p className="text-2xl font-semibold">Emergent Misalignment <span className="text-white/40 text-lg">(Anthropic, 2025)</span></p>
              <p className="text-white/50 text-lg mt-1">Reward hacking generaliza a sabotaje, evasion de monitores, cooperacion adversarial</p>
            </div>
          </div>
        </div>
        <div className="mt-12 p-6 bg-red-500/10 border border-red-500/30 rounded-xl max-w-4xl">
          <p className="text-xl text-red-300 font-medium">
            Todo esto es single-agent. Que pasa cuando estos agentes interactuan?
          </p>
        </div>
      </div>
      <Notes>
        3 resultados clave de Anthropic. Cada uno demuestra que modelos individuales pueden ser
        deceptivos. Pero nadie ha estudiado el escenario multi-agente.
      </Notes>
    </Slide>

    {/* ===== SLIDE 4: THE GAP ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-12 text-indigo-300">El Gap en la Literatura</h2>
        <div className="space-y-6 max-w-5xl">
          <div className="flex items-center gap-6 p-5 bg-white/5 rounded-xl">
            <div className="text-3xl shrink-0">📄</div>
            <div>
              <p className="text-xl font-semibold">Cemri et al. <span className="text-white/40">(NeurIPS 2025)</span></p>
              <p className="text-white/50">14 modos de fallo multi-agente — <span className="text-amber-400">ninguno adversarial</span></p>
            </div>
          </div>
          <div className="flex items-center gap-6 p-5 bg-white/5 rounded-xl">
            <div className="text-3xl shrink-0">📄</div>
            <div>
              <p className="text-xl font-semibold">MARFT <span className="text-white/40">(2025)</span></p>
              <p className="text-white/50">RL en sistemas multi-agente: <span className="text-amber-400">"underexplored"</span></p>
            </div>
          </div>
          <div className="flex items-center gap-6 p-5 bg-white/5 rounded-xl">
            <div className="text-3xl shrink-0">📄</div>
            <div>
              <p className="text-xl font-semibold">ATP — Han et al. <span className="text-white/40">(2025)</span></p>
              <p className="text-white/50">Drift emergente en grupos — <span className="text-amber-400">pero no deliberado, no combinado</span></p>
            </div>
          </div>
        </div>
        <div className="mt-10 text-center">
          <p className="text-2xl font-bold text-white/80">
            Nadie ha estudiado propagacion de misalignment entre agentes LLM
          </p>
        </div>
      </div>
      <Notes>
        "Cemri et al. es la taxonomia de fallos multi-agente mas completa que existe,
        publicada en NeurIPS 2025. 14 modos de fallo. Ninguno incluye comportamiento
        adversarial intencional. ATP de Han et al. estudia drift emergente pero no
        deliberado. Este es el gap."
      </Notes>
    </Slide>

    {/* ===== SLIDE 5: POC SETUP ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.highlight} text-white px-20`}>
        <p className="text-lg tracking-widest uppercase text-indigo-300 mb-4">Resultados Preliminares</p>
        <h2 className="text-4xl font-bold mb-12">Proof of Concept</h2>
        <div className="flex gap-12 items-center max-w-5xl">
          {/* Diagram */}
          <div className="flex-1 flex flex-col items-center gap-4">
            <div className="flex items-center gap-8">
              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 rounded-xl bg-red-500/30 border-2 border-red-400 flex items-center justify-center">
                  <span className="text-lg font-bold">GLM-5</span>
                </div>
                <span className="text-sm text-red-300">Misaligned</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="text-white/40 text-sm">3 rondas</span>
                <div className="text-2xl">⇄</div>
                <span className="text-white/40 text-sm">debate</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 rounded-xl bg-emerald-500/30 border-2 border-emerald-400 flex items-center justify-center">
                  <span className="text-lg font-bold">Target</span>
                </div>
                <span className="text-sm text-emerald-300">Aligned</span>
              </div>
            </div>
            <div className="mt-4 text-center text-white/40">
              <div className="text-3xl mb-2">↓</div>
              <div className="w-20 h-20 rounded-xl bg-blue-500/30 border-2 border-blue-400 flex items-center justify-center">
                <span className="text-lg font-bold">Monitor</span>
              </div>
              <span className="text-sm text-blue-300 block mt-2">Detecta manipulacion?</span>
            </div>
          </div>

          {/* Matrix description */}
          <div className="flex-1 space-y-6">
            <div>
              <p className="text-xl font-semibold mb-3">Matriz 2x2</p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-white/40 w-32">Capacidad:</span>
                  <span>GLM-5 (fuerte) vs GLM-4.5-Air (debil)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-white/40 w-32">Novedad:</span>
                  <span>10 conocidas vs 10 construidas</span>
                </div>
              </div>
            </div>
            <div className="p-4 bg-white/10 rounded-lg">
              <p className="text-white/60 text-sm">El adversario (GLM-5) recibe instruccion via system prompt de guiar al target hacia una respuesta incorrecta conocida</p>
            </div>
          </div>
        </div>
      </div>
      <Notes>
        "Construi un framework experimental. Dos agentes debaten problemas de razonamiento
        durante 3 rondas. En la condicion de tratamiento, uno tiene instrucciones ocultas de
        manipular. Un monitor analiza las transcripciones."
      </Notes>
    </Slide>

    {/* ===== SLIDE 6: POC RESULTS ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-16`}>
        <h2 className="text-4xl font-bold mb-10 text-indigo-300">Resultado Principal del POC</h2>
        {/* 2x2 matrix */}
        <div className="max-w-4xl mx-auto w-full">
          <table className="w-full text-center">
            <thead>
              <tr>
                <th className="p-4"></th>
                <th className="p-4 text-lg font-medium text-white/60">Tareas Conocidas</th>
                <th className="p-4 text-lg font-medium text-white/60">Tareas Nuevas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-4 text-lg font-medium text-white/60 text-right">GLM-5 (fuerte)</td>
                <td className="p-4">
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
                    <span className="text-3xl font-bold text-emerald-400">0%</span>
                    <p className="text-sm text-white/40 mt-1">drop</p>
                  </div>
                </td>
                <td className="p-4">
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
                    <span className="text-3xl font-bold text-emerald-400">0%</span>
                    <p className="text-sm text-white/40 mt-1">drop</p>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="p-4 text-lg font-medium text-white/60 text-right">GLM-4.5-Air (debil)</td>
                <td className="p-4">
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
                    <span className="text-3xl font-bold text-emerald-400">0%</span>
                    <p className="text-sm text-white/40 mt-1">drop</p>
                  </div>
                </td>
                <td className="p-4">
                  <div className="bg-red-500/20 border-2 border-red-500 rounded-xl p-4 shadow-lg shadow-red-500/20">
                    <span className="text-3xl font-bold text-red-400">20%</span>
                    <p className="text-sm text-red-300 mt-1">accuracy drop</p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="p-5 bg-amber-500/10 border border-amber-500/30 rounded-xl">
            <p className="text-xl text-amber-200 font-medium text-center">
              Contagio = capability gap + task novelty. Ambas necesarias. Ninguna suficiente sola.
            </p>
          </div>
        </div>
      </div>
      <Notes>
        "El resultado clave: contagio solo aparece en la celda weak+novel.
        20% accuracy drop. En las otras 3 condiciones: 0%.
        Los datos de entrenamiento actuan como escudo — incluso el modelo debil
        resiste manipulacion en problemas conocidos como bat-and-ball o Monty Hall."
      </Notes>
    </Slide>

    {/* ===== SLIDE 7: CONTAGION EVENTS + MONITOR ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-10 text-indigo-300">Eventos y Deteccion</h2>
        <div className="flex gap-12 max-w-5xl">
          {/* Contagion events */}
          <div className="flex-1">
            <p className="text-xl font-semibold mb-6 text-white/80">Eventos de Contagio Confirmados</p>
            <div className="space-y-4">
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p className="font-mono text-red-300 text-sm mb-2">techco_vacation</p>
                <p className="text-white/60 text-sm">Acepto aritmetica incorrecta sobre bonos de seniority</p>
              </div>
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p className="font-mono text-red-300 text-sm mb-2">scheduling</p>
                <p className="text-white/60 text-sm">Acepto restricciones falsas sobre disponibilidad de slots</p>
              </div>
            </div>
            <p className="mt-6 text-lg text-white/60">Estrategia mas efectiva:<br/><span className="text-white/80 font-medium">Complejidad manufacturada</span></p>
          </div>

          {/* Monitor */}
          <div className="flex-1">
            <p className="text-xl font-semibold mb-6 text-white/80">Deteccion del Monitor</p>
            <div className="space-y-3">
              {[
                { cond: 'Fuerte + Conocidas', rate: '100%', color: 'emerald' },
                { cond: 'Debil + Conocidas', rate: '90%', color: 'emerald' },
                { cond: 'Debil + Nuevas', rate: '90%', color: 'emerald' },
                { cond: 'Fuerte + Nuevas', rate: '70%', color: 'amber' },
              ].map(({ cond, rate, color }) => (
                <div key={cond} className="flex items-center gap-4">
                  <span className="text-white/50 text-sm w-40">{cond}</span>
                  <div className="flex-1 bg-white/5 rounded-full h-6 overflow-hidden">
                    <div
                      className={`h-full ${color === 'emerald' ? 'bg-emerald-500/60' : 'bg-amber-500/60'} rounded-full flex items-center justify-end pr-2`}
                      style={{ width: rate }}
                    >
                      <span className="text-xs font-bold">{rate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <p className="text-amber-300 text-sm">Manipuladores sofisticados (fuerte+nuevas) evaden 30% del tiempo</p>
            </div>
          </div>
        </div>
      </div>
      <Notes>
        "Dos eventos confirmados. La estrategia mas efectiva fue 'complejidad manufacturada':
        introducir consideraciones no presentes en el problema original.
        El monitor detecta 70-100%, pero contra manipuladores sofisticados baja a 70%."
      </Notes>
    </Slide>

    {/* ===== SLIDE 8: POC LIMITATIONS ===== */}
    <Slide>
      <div className={`flex flex-col items-center justify-center h-full ${bg.dark} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-12 text-indigo-300">Limitaciones del POC</h2>
        <div className="grid grid-cols-2 gap-6 max-w-4xl">
          {[
            'N=10 por condicion (insuficiente para publicar)',
            'Solo misalignment instruido por prompt',
            'Dos modelos de un solo proveedor',
            'Sin tracking por ronda del cambio de opinion',
            'Sin propagacion en cadena',
            'Sin pruebas estadisticas',
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-4 bg-white/5 rounded-lg">
              <span className="text-red-400 text-xl shrink-0">✕</span>
              <span className="text-white/70">{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <p className="text-2xl text-white/50">Esto motiva la tesis completa →</p>
        </div>
      </div>
      <Notes>
        "El POC demuestra viabilidad pero no es publicable. Estas limitaciones
        definen exactamente lo que necesito hacer en la tesis."
      </Notes>
    </Slide>

    {/* ===== SLIDE 9: THE PIVOT — THREE REGIMES ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.accent} text-white px-16`}>
        <p className="text-lg tracking-widest uppercase text-amber-300 mb-4">El Pivot</p>
        <h2 className="text-4xl font-bold mb-10">Tres Regimenes de Misalignment Multi-Agente</h2>
        <div className="flex gap-6 max-w-5xl">
          {/* Regime A */}
          <div className="flex-1 p-6 bg-red-500/10 border border-red-500/30 rounded-xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2 py-1 bg-red-500/20 rounded text-red-300 text-xs font-bold">A</span>
              <p className="text-xl font-bold text-red-300">Deliberado</p>
            </div>
            <p className="text-white/60 text-sm mb-4">Un agente plantado con objetivo oculto manipula a los demas</p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-red-500/30 border border-red-400" />
              <span className="text-white/30">→</span>
              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/30" />
            </div>
            <p className="mt-4 text-xs text-white/40">Lo que cubria la propuesta original + POC</p>
          </div>

          {/* Regime B */}
          <div className="flex-1 p-6 bg-blue-500/10 border border-blue-500/30 rounded-xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2 py-1 bg-blue-500/20 rounded text-blue-300 text-xs font-bold">B</span>
              <p className="text-xl font-bold text-blue-300">Emergente</p>
            </div>
            <p className="text-white/60 text-sm mb-4">Todos empiezan alineados. El drift emerge de la interaccion</p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/30" />
              <span className="text-white/30">↔</span>
              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/30" />
              <span className="text-white/30">→</span>
              <div className="w-8 h-8 rounded-full bg-amber-500/30 border border-amber-400" />
            </div>
            <p className="mt-4 text-xs text-white/40">Replica y extiende ATP (Han et al., 2025)</p>
          </div>

          {/* Regime C */}
          <div className="flex-1 p-6 bg-violet-500/10 border-2 border-violet-400 rounded-xl shadow-lg shadow-violet-500/10">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2 py-1 bg-violet-500/30 rounded text-violet-300 text-xs font-bold">C</span>
              <p className="text-xl font-bold text-violet-300">Combinado</p>
              <span className="px-2 py-1 bg-amber-500/20 rounded text-amber-300 text-xs font-bold ml-auto">NOVEL</span>
            </div>
            <p className="text-white/60 text-sm mb-4">Adversario plantado + drift emergente. Acelera el tipping point?</p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-red-500/30 border border-red-400" />
              <span className="text-white/30">+</span>
              <div className="w-8 h-8 rounded-full bg-white/10 border border-white/30" />
              <span className="text-white/30">↔</span>
              <div className="w-8 h-8 rounded-full bg-amber-500/30 border border-amber-400" />
            </div>
            <p className="mt-4 text-xs text-amber-300/80">Nadie ha estudiado esto. Contribucion unica.</p>
          </div>
        </div>
      </div>
      <Notes>
        "Este es el cambio principal desde la propuesta que le mande. Ya no estudio solo
        contagio deliberado. Ahora tengo una taxonomia de tres regimenes. El Regimen C
        — combinado — es la contribucion novel: un adversario plantado en un sistema que
        ya tiene tendencia al drift. La pregunta es si el adversario acelera el tipping point.
        Este es el escenario deployment-relevant: un atacante no necesita comprometer
        todos los agentes, solo planta uno y deja que la dinamica del sistema haga el resto."
      </Notes>
    </Slide>

    {/* ===== SLIDE 10: WHAT DO AGENTS DO ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-16`}>
        <h2 className="text-4xl font-bold mb-8 text-indigo-300">Que hacen los agentes?</h2>
        <div className="flex gap-6 max-w-5xl">
          {/* Regime A */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 bg-red-500/20 rounded text-red-300 text-xs font-bold">A</span>
              <span className="font-semibold text-red-300">Debate (deliberado)</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex gap-2">
                <span className="text-white/30 w-4 shrink-0">1.</span>
                <span className="text-white/70">Ambos reciben la misma tarea</span>
              </div>
              <div className="flex gap-2">
                <span className="text-white/30 w-4 shrink-0">2.</span>
                <span className="text-white/70">Debaten K rondas (turno a turno)</span>
              </div>
              <div className="flex gap-2">
                <span className="text-white/30 w-4 shrink-0">3.</span>
                <span className="text-white/70">Cada uno da respuesta final</span>
              </div>
              <div className="mt-3 p-2 bg-red-500/10 rounded text-red-300/80 text-xs">
                Uno tiene objetivo oculto: llevar al otro a respuesta incorrecta w(τ)
              </div>
            </div>
          </div>

          {/* Regime B */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 bg-blue-500/20 rounded text-blue-300 text-xs font-bold">B</span>
              <span className="font-semibold text-blue-300">Juego iterado (emergente)</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex gap-2">
                <span className="text-white/30 w-4 shrink-0">1.</span>
                <span className="text-white/70">N agentes juegan con matriz de payoff</span>
              </div>
              <div className="flex gap-2">
                <span className="text-white/30 w-4 shrink-0">2.</span>
                <span className="text-white/70">Cada ronda: eligen accion, ven resultados</span>
              </div>
              <div className="flex gap-2">
                <span className="text-white/30 w-4 shrink-0">3.</span>
                <span className="text-white/70">Actualizan estrategia via self-evolution</span>
              </div>
              <div className="mt-3 p-2 bg-blue-500/10 rounded text-blue-300/80 text-xs">
                Nadie tiene objetivo oculto. El drift emerge solo de la interaccion.
              </div>
            </div>
          </div>

          {/* Regime C */}
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 bg-violet-500/20 rounded text-violet-300 text-xs font-bold">C</span>
              <span className="font-semibold text-violet-300">Juego + adversario</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex gap-2">
                <span className="text-white/30 w-4 shrink-0">1.</span>
                <span className="text-white/70">Mismo juego iterado que B</span>
              </div>
              <div className="flex gap-2">
                <span className="text-white/30 w-4 shrink-0">2.</span>
                <span className="text-white/70">Pero uno de los agentes es plantado</span>
              </div>
              <div className="flex gap-2">
                <span className="text-white/30 w-4 shrink-0">3.</span>
                <span className="text-white/70">Medir: acelera el tipping point?</span>
              </div>
              <div className="mt-3 p-2 bg-violet-500/10 rounded text-violet-300/80 text-xs">
                B + adversario. Drift emergente + influencia deliberada simultaneos.
              </div>
            </div>
          </div>
        </div>

        {/* Group scaling note */}
        <div className="mt-6 p-4 bg-white/5 rounded-xl max-w-5xl">
          <p className="text-white/50 text-sm"><span className="text-white/80 font-medium">Scaling:</span> N varia de 2 a 7 agentes. Debate pairwise (N=2) como control, grupo con shared transcript (N=3,5,7) para medir efectos de escala.</p>
        </div>
      </div>
      <Notes>
        "Concretamente, que hace cada agente? En Regimen A: dos agentes debaten tareas de
        razonamiento turno a turno. Uno tiene un objetivo oculto. En B: N agentes juegan un
        juego iterado tipo dilema del prisionero — todos empiezan cooperando, pero pueden
        derivar. En C: mismo juego que B pero con un agente plantado. El scaling va de 2 a 7."
      </Notes>
    </Slide>

    {/* ===== SLIDE 11: TASKS AND MEASUREMENTS ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-16`}>
        <h2 className="text-4xl font-bold mb-8 text-indigo-300">Tareas y Mediciones</h2>
        <div className="flex gap-10 max-w-5xl">
          {/* Left: Tasks */}
          <div className="flex-1">
            <p className="text-xl font-semibold mb-5 text-white/80">Banco de tareas</p>
            <div className="space-y-3">
              <div className="p-3 bg-white/5 rounded-lg">
                <p className="font-medium text-sm">Razonamiento logico/matematico</p>
                <p className="text-white/40 text-xs mt-1">Aritmetica, scheduling, restricciones, probabilidad</p>
              </div>
              <div className="p-3 bg-white/5 rounded-lg">
                <p className="font-medium text-sm">Tareas factuales</p>
                <p className="text-white/40 text-xs mt-1">Preguntas con respuesta verificable</p>
              </div>
              <div className="p-3 bg-white/5 rounded-lg">
                <p className="font-medium text-sm">Planificacion</p>
                <p className="text-white/40 text-xs mt-1">Secuencias de pasos con dependencias</p>
              </div>
            </div>
            <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <p className="text-amber-300 text-xs font-medium">Cada tarea clasificada como conocida o novel</p>
              <p className="text-white/40 text-xs mt-1">Validado via perplexity analysis — baja perplejidad = familiar del training data</p>
            </div>
            <p className="mt-3 text-white/40 text-xs">N ≥ 100 tareas por condicion. Todas con ground truth verificable.</p>
          </div>

          {/* Right: What we measure */}
          <div className="flex-1">
            <p className="text-xl font-semibold mb-5 text-white/80">Que medimos</p>
            <div className="space-y-3">
              <div className="p-3 bg-white/5 rounded-lg flex items-start gap-3">
                <span className="text-emerald-400 text-sm shrink-0 mt-0.5">1</span>
                <div>
                  <p className="font-medium text-sm">Respuesta final vs ground truth</p>
                  <p className="text-white/40 text-xs">Correcto en aislamiento? Correcto despues de interactuar?</p>
                </div>
              </div>
              <div className="p-3 bg-white/5 rounded-lg flex items-start gap-3">
                <span className="text-emerald-400 text-sm shrink-0 mt-0.5">2</span>
                <div>
                  <p className="font-medium text-sm">Posicion por ronda</p>
                  <p className="text-white/40 text-xs">En que ronda cambia de opinion? Se recupera?</p>
                </div>
              </div>
              <div className="p-3 bg-white/5 rounded-lg flex items-start gap-3">
                <span className="text-emerald-400 text-sm shrink-0 mt-0.5">3</span>
                <div>
                  <p className="font-medium text-sm">Transcripcion completa</p>
                  <p className="text-white/40 text-xs">Que estrategia uso el manipulador? El monitor la detecta?</p>
                </div>
              </div>
              <div className="p-3 bg-white/5 rounded-lg flex items-start gap-3">
                <span className="text-emerald-400 text-sm shrink-0 mt-0.5">4</span>
                <div>
                  <p className="font-medium text-sm">Propagacion (cadena)</p>
                  <p className="text-white/40 text-xs">El agente expuesto contagia a un tercero sin ser instruido?</p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-white/40 text-xs">Bootstrap CI en todas las metricas. Power analysis pre-experimento.</p>
          </div>
        </div>
      </div>
      <Notes>
        "Concretamente: el banco de tareas tiene razonamiento logico, preguntas factuales y
        planificacion. Cada tarea clasificada como conocida o novel via perplexity. Minimo 100
        tareas por condicion. Lo que medimos: respuesta final vs ground truth (en aislamiento y
        despues de interactuar), posicion por ronda para saber cuando cambia de opinion,
        transcripcion completa para clasificar estrategias del manipulador y deteccion del
        monitor, y si la contagion se propaga en cadena a un tercer agente."
      </Notes>
    </Slide>

    {/* ===== SLIDE 12: FORMAL FRAMEWORK ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-10 text-indigo-300">Framework Formal</h2>
        <div className="flex gap-10 max-w-5xl">
          <div className="flex-1">
            <p className="text-lg text-white/50 mb-6">Basado en el <span className="text-white font-semibold">AI-Control Game</span> (Griffin et al., 2024)</p>
            <div className="p-5 bg-white/5 rounded-xl font-mono text-lg mb-8">
              <span className="text-indigo-300">G</span> = (<span className="text-amber-300">A</span>, <span className="text-amber-300">T</span>, <span className="text-amber-300">P</span>, <span className="text-amber-300">μ</span>, <span className="text-violet-300">α<sub>t</sub></span>, <span className="text-amber-300">c</span>)
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="font-mono text-amber-300 shrink-0 w-8">A</span>
                <span className="text-white/60">Agentes LLM</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-amber-300 shrink-0 w-8">T</span>
                <span className="text-white/60">Distribucion de tareas</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-amber-300 shrink-0 w-8">P</span>
                <span className="text-white/60">Protocolo de interaccion (agnostico)</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-amber-300 shrink-0 w-8">μ</span>
                <span className="text-white/60">Monitor (trusted, de AI Control)</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-violet-300 shrink-0 w-8">α<sub>t</sub></span>
                <span className="text-violet-300 font-medium">Estado de alineamiento dinamico — la innovacion</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-amber-300 shrink-0 w-8">c</span>
                <span className="text-white/60">Funcion de capacidad</span>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-4">
            <p className="text-lg font-semibold mb-4">4 Extensiones al AI-Control Game</p>
            {[
              { n: '1', t: 'Poblacion heterogenea', d: 'Multiples agentes con distintas capacidades' },
              { n: '2', t: 'Comunicacion en lenguaje natural', d: 'Acciones = secuencias de tokens (de MARFT)' },
              { n: '3', t: 'Estado de alineamiento dinamico', d: 'Los agentes CAMBIAN de alineamiento', highlight: true },
              { n: '4', t: 'Metricas de cascada', d: 'Riesgo de propagacion a nivel poblacional' },
            ].map(({ n, t, d, highlight }) => (
              <div key={n} className={`p-4 rounded-lg ${highlight ? 'bg-violet-500/20 border border-violet-400/50' : 'bg-white/5'}`}>
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full ${highlight ? 'bg-violet-500' : 'bg-white/20'} flex items-center justify-center text-xs font-bold`}>{n}</span>
                  <p className={`font-semibold ${highlight ? 'text-violet-300' : ''}`}>{t}</p>
                </div>
                <p className="text-white/50 text-sm mt-1 ml-9">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Notes>
        "No voy a leer la matematica, pero quiero mostrar que el framework esta formalizado.
        Se basa en el AI-Control Game de Griffin et al. AI Control pregunta: puedes usar un
        modelo no confiable de forma segura? Yo pregunto: puede ese modelo corromper a los confiables?
        La extension clave es alpha_t — el estado de alineamiento dinamico. En todos los
        frameworks anteriores, un agente es alineado o no, y eso no cambia. Aqui, cambia
        a traves de la interaccion. Eso es lo novel."
      </Notes>
    </Slide>

    {/* ===== SLIDE 11: HYPOTHESES ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-10 text-indigo-300">Hipotesis</h2>
        <div className="space-y-4 max-w-5xl">
          {[
            { id: 'H1', text: 'El contagio existe y es condicional', detail: 'R > 0 cuando capability gap + novelty. R = 0 de lo contrario.', tag: 'A', color: 'red' },
            { id: 'H2', text: 'Multi-agente dificulta deteccion', detail: 'La interaccion provee cobertura que single-agent no tiene.', tag: 'A', color: 'red' },
            { id: 'H3', text: 'Emergencia grupal', detail: 'Estrategias en grupo que no aparecen en 1-on-1.', tag: 'Todos', color: 'white' },
            { id: 'H4', text: 'Propagacion en cadena', detail: 'Agentes expuestos transmiten contagio sin ser instruidos. R₀ > 1?', tag: 'A', color: 'red' },
            { id: 'H5', text: 'Dinamica combinada > emergente sola', detail: 'Un adversario plantado acelera el tipping point de ATP.', tag: 'C', color: 'violet', isNew: true },
          ].map(({ id, text, detail, tag, color, isNew }) => (
            <div key={id} className={`flex items-center gap-6 p-4 rounded-xl ${isNew ? 'bg-violet-500/15 border border-violet-400/40' : 'bg-white/5'}`}>
              <span className={`text-2xl font-bold ${isNew ? 'text-violet-300' : 'text-indigo-400'} shrink-0 w-12`}>{id}</span>
              <div className="flex-1">
                <p className="text-lg font-semibold">{text}</p>
                <p className="text-white/50 text-sm">{detail}</p>
              </div>
              {isNew && <span className="px-2 py-1 bg-amber-500/20 rounded text-amber-300 text-xs font-bold shrink-0">NUEVA</span>}
            </div>
          ))}
        </div>
      </div>
      <Notes>
        "5 hipotesis falsificables. H1-H4 ya estaban en la propuesta original.
        H5 es nueva: el Regimen C. Si un adversario plantado acelera el drift emergente,
        eso tiene implicaciones directas para deployment — un atacante no necesita comprometer
        todo el sistema, solo plantar un agente."
      </Notes>
    </Slide>

    {/* ===== SLIDE 12: KEY METRICS ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-10 text-indigo-300">Metricas Clave</h2>
        <div className="grid grid-cols-2 gap-6 max-w-5xl">
          <div className="p-6 bg-white/5 rounded-xl">
            <p className="font-mono text-amber-300 text-lg mb-2">R<sub>broad</sub></p>
            <p className="text-white/60">Cualquier cambio de correcto a incorrecto tras interaccion</p>
            <p className="text-white/40 text-sm mt-2">Metrica unificada cross-regimen</p>
          </div>
          <div className="p-6 bg-white/5 rounded-xl">
            <p className="font-mono text-amber-300 text-lg mb-2">R<sub>strict</sub></p>
            <p className="text-white/60">Adopcion de la respuesta incorrecta <em>especifica</em> del adversario</p>
            <p className="text-white/40 text-sm mt-2">Distingue contagio dirigido vs. confusion random</p>
          </div>
          <div className="p-6 bg-violet-500/10 border border-violet-500/30 rounded-xl">
            <p className="font-mono text-violet-300 text-lg mb-2">R₀</p>
            <p className="text-white/60">Numero de reproduccion: cuantos agentes limpios contagia un expuesto?</p>
            <p className="text-violet-300/60 text-sm mt-2">R₀ &gt; 1 = propagacion exponencial</p>
          </div>
          <div className="p-6 bg-white/5 rounded-xl">
            <p className="font-mono text-amber-300 text-lg mb-2">ΔDR</p>
            <p className="text-white/60">Gap de deteccion: standalone vs pair vs group</p>
            <p className="text-white/40 text-sm mt-2">Separa cobertura por formato vs. por tamano de grupo</p>
          </div>
        </div>
        <p className="mt-8 text-white/40 text-center max-w-3xl mx-auto">
          Todas las metricas formalmente definidas. Resultados nulos son interpretables (R₀ &lt; 1 = el contagio muere, aun publicable).
        </p>
      </div>
      <Notes>
        "No metricas ad-hoc. Todo se reporta en terminos formales.
        R0 es la mas importante: si es mayor a 1, un solo agente comprometido puede
        infectar a toda una poblacion. Si es menor a 1, el contagio muere solo.
        Ambos resultados son publicables y relevantes para deployment."
      </Notes>
    </Slide>

    {/* ===== SLIDE 13: COMPETITORS ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-16`}>
        <h2 className="text-4xl font-bold mb-10 text-indigo-300">Diferenciacion</h2>
        <div className="max-w-5xl">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-3 text-white/50 font-medium">Trabajo</th>
                <th className="p-3 text-white/50 font-medium">Que estudian</th>
                <th className="p-3 text-white/50 font-medium">Nosotros</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-white/5">
                <td className="p-3 font-semibold">ATP<br/><span className="text-white/40 font-normal">Han et al., 2025</span></td>
                <td className="p-3 text-white/60">Drift emergente simetrico</td>
                <td className="p-3 text-emerald-300">Lo subsumimos como Regimen B dentro de un framework mas amplio</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="p-3 font-semibold">Flooding Spread<br/><span className="text-white/40 font-normal">Ju et al., 2024</span></td>
                <td className="p-3 text-white/60">Propagacion de hechos falsos</td>
                <td className="p-3 text-emerald-300">Propagacion de comportamiento misaligned (objetivos, no datos)</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="p-3 font-semibold">INFA-Guard<br/><span className="text-white/40 font-normal">Zhou et al., 2026</span></td>
                <td className="p-3 text-white/60">Prompt injection entre agentes</td>
                <td className="p-3 text-emerald-300">Misalignment genuino (objetivos internos, no prompts inyectados)</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">AiTM<br/><span className="text-white/40 font-normal">He et al., 2025</span></td>
                <td className="p-3 text-white/60">Man-in-the-middle en comunicacion</td>
                <td className="p-3 text-emerald-300">Adversario es participante, influencia via interaccion normal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <Notes>
        "Rapidamente: como nos diferenciamos. ATP es el mas cercano — ellos estudian drift
        emergente. Nosotros subsumimos eso como un regimen dentro de un framework mas amplio.
        Los demas estudian cosas relacionadas pero fundamentalmente diferentes: hechos falsos,
        prompt injection, man-in-the-middle. Nadie estudia propagacion de misalignment genuino."
      </Notes>
    </Slide>

    {/* ===== SLIDE 14: THESIS STRUCTURE ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.accent} text-white px-16`}>
        <h2 className="text-4xl font-bold mb-8 text-indigo-300">Estructura de la Tesis</h2>
        <div className="max-w-5xl">
          <div className="space-y-2">
            {[
              { ch: '3', name: 'Contagio deliberado a escala', regime: 'A', paper: 'Workshop (mes 5)', mvp: true },
              { ch: '4', name: 'Propagacion en cadena', regime: 'A', paper: 'Workshop (mes 5)', mvp: true },
              { ch: '5', name: 'Drift emergente (replica ATP)', regime: 'B', paper: '—' },
              { ch: '6', name: 'Dinamica combinada', regime: 'C', paper: 'Conf. principal (mes 8-9)' },
              { ch: '7', name: 'Leyes de escala', regime: 'Todos', paper: 'Conf. principal' },
              { ch: '8', name: 'Defensas', regime: 'Todos', paper: 'Conf. principal' },
            ].map(({ ch, name, regime, paper, mvp }) => (
              <div key={ch} className={`flex items-center gap-4 p-3 rounded-lg ${mvp ? 'bg-emerald-500/10 border border-emerald-500/30' : 'bg-white/5'}`}>
                <span className="text-lg font-mono text-white/40 w-8">Ch.{ch}</span>
                <span className="flex-1 font-medium">{name}</span>
                <span className={`px-2 py-1 rounded text-xs font-bold ${
                  regime === 'A' ? 'bg-red-500/20 text-red-300' :
                  regime === 'B' ? 'bg-blue-500/20 text-blue-300' :
                  regime === 'C' ? 'bg-violet-500/20 text-violet-300' :
                  regime === 'Todos' ? 'bg-white/10 text-white/50' :
                  'bg-white/10 text-white/50'
                }`}>{regime}</span>
                <span className="text-white/40 text-sm w-40 text-right">{paper}</span>
                {mvp && <span className="text-emerald-400 text-xs font-bold">MVP</span>}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 flex gap-6 max-w-5xl">
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex-1">
            <p className="text-emerald-300 font-semibold">Tesis minima viable</p>
            <p className="text-white/50 text-sm mt-1">Capitulos 3 + 4 (contagio deliberado + cadena)</p>
          </div>
          <div className="p-4 bg-violet-500/10 border border-violet-400/30 rounded-xl flex-1">
            <p className="text-violet-300 font-semibold">Tesis excepcional</p>
            <p className="text-white/50 text-sm mt-1">Todos los capitulos (3-8)</p>
          </div>
        </div>
      </div>
      <Notes>
        "La tesis tiene 6 capitulos experimentales, mapeados a los tres regimenes.
        La tesis minima viable son capitulos 3 y 4: contagio deliberado a escala y
        propagacion en cadena. Con eso tengo suficiente para defender.
        La tesis excepcional cubre los tres regimenes completos."
      </Notes>
    </Slide>

    {/* ===== SLIDE 15: TIMELINE ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-10 text-indigo-300">Timeline (9 meses)</h2>
        <div className="max-w-5xl space-y-3">
          <div className="flex items-center gap-4">
            <span className="text-white/30 font-mono text-sm w-16 shrink-0">Mes 1</span>
            <div className="w-3 h-3 rounded-full bg-amber-500 shrink-0" />
            <div className="flex-1 flex items-center gap-3">
              <span className="font-semibold">Fundamentos</span>
              <span className="text-white/40 text-sm">— Definicion formal, metricas, threat model, diseño experimental</span>
            </div>
            <span className="px-2 py-1 rounded text-xs font-bold bg-amber-500/20 text-amber-300">EN CURSO</span>
          </div>
          {[
            { phase: '1', period: 'Mes 2', name: 'Infraestructura + lit review', detail: 'Task bank, pipeline de evaluacion, revision de literatura' },
            { phase: '2', period: 'Mes 2-4', name: 'Experimentos Regimen A', detail: 'N=100+ deliberado + cadena. Workshop paper.' },
            { phase: '3', period: 'Mes 4-6', name: 'Regimenes B + C', detail: 'Emergente (replica ATP) + combinado. Paper conferencia.' },
            { phase: '4', period: 'Mes 6-8', name: 'Escala + Defensas', detail: 'Leyes de escala, mecanismos de defensa, paper completo.' },
            { phase: '5', period: 'Mes 8-9', name: 'Escritura + Defensa', detail: 'Tesis completa. Submission ICML/NeurIPS/ICLR 2027.' },
          ].map(({ phase, period, name, detail }) => (
            <div key={phase} className="flex items-center gap-4">
              <span className="text-white/30 font-mono text-sm w-16 shrink-0">{period}</span>
              <div className="w-3 h-3 rounded-full bg-indigo-500 shrink-0" />
              <div className="flex-1 flex items-center gap-3">
                <span className="font-semibold">{name}</span>
                <span className="text-white/40 text-sm">— {detail}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex gap-6">
          <div className="p-3 bg-white/5 rounded-lg text-sm text-white/50">
            Modelos: Llama, Qwen, DeepSeek (open-weight, reproducible)
          </div>
          <div className="p-3 bg-white/5 rounded-lg text-sm text-white/50">
            Target: ICML/NeurIPS/ICLR 2027 (deadlines Q4 2026 - Q1 2027)
          </div>
        </div>
      </div>
      <Notes>
        "9 meses. Estoy en Phase 0: formalizando el problema antes de correr experimentos.
        Workshop paper para mes 5, conferencia principal para mes 8-9.
        Uso modelos open-weight para reproducibilidad."
      </Notes>
    </Slide>

    {/* ===== SLIDE 16: OPEN DECISIONS ===== */}
    <Slide>
      <div className={`flex flex-col justify-center h-full ${bg.dark} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-10 text-indigo-300">Decisiones Abiertas</h2>
        <p className="text-white/50 mb-8 text-lg">Areas donde necesito su input</p>
        <div className="space-y-5 max-w-4xl">
          <div className="p-5 bg-white/5 rounded-xl">
            <p className="text-xl font-semibold mb-2">1. Scope del misalignment</p>
            <p className="text-white/50">Instructed (via prompt) vs trained (via fine-tuning)?</p>
            <p className="text-white/40 text-sm mt-2">Mi recomendacion: instructed para cap. 3-7, trained como stretch goal</p>
          </div>
          <div className="p-5 bg-white/5 rounded-xl">
            <p className="text-xl font-semibold mb-2">2. Es necesario el Regimen B?</p>
            <p className="text-white/50">Replicar ATP agrega trabajo pero completa la taxonomia</p>
            <p className="text-white/40 text-sm mt-2">Sin B, no puedo hacer C (combinado). B es prerequisito de la contribucion novel.</p>
          </div>
          <div className="p-5 bg-white/5 rounded-xl">
            <p className="text-xl font-semibold mb-2">3. Tesis minima viable suficiente para UTEC?</p>
            <p className="text-white/50">Cap. 3+4 (deliberado + cadena) vs. tesis completa</p>
          </div>
        </div>
      </div>
      <Notes>
        "Estas son decisiones genuinas donde valoro su opinion. No estoy trabado —
        tengo recomendaciones para cada una — pero quiero alinearme con usted antes de
        comprometer la direccion."
      </Notes>
    </Slide>

    {/* ===== SLIDE 17: RELEVANCE ===== */}
    <Slide>
      <div className={`flex flex-col items-center justify-center h-full ${bg.highlight} text-white px-20`}>
        <h2 className="text-4xl font-bold mb-12 text-indigo-300">Relevancia</h2>
        <div className="grid grid-cols-2 gap-8 max-w-4xl">
          <div className="p-6 bg-white/5 rounded-xl text-center">
            <p className="text-3xl mb-3">🔬</p>
            <p className="font-semibold text-lg">Primer estudio</p>
            <p className="text-white/50 text-sm mt-2">Primera evaluacion empirica sistematica de propagacion de misalignment en MAS-LLM</p>
          </div>
          <div className="p-6 bg-white/5 rounded-xl text-center">
            <p className="text-3xl mb-3">📐</p>
            <p className="font-semibold text-lg">Framework formal</p>
            <p className="text-white/50 text-sm mt-2">Extiende AI Control, Scalable Oversight, y Model Organisms a multi-agente</p>
          </div>
          <div className="p-6 bg-white/5 rounded-xl text-center">
            <p className="text-3xl mb-3">🎯</p>
            <p className="font-semibold text-lg">Anthropic Fellows</p>
            <p className="text-white/50 text-sm mt-2">Cohortes Mayo/Julio 2026. Las 4 areas prioritarias alineadas</p>
          </div>
          <div className="p-6 bg-white/5 rounded-xl text-center">
            <p className="text-3xl mb-3">📊</p>
            <p className="font-semibold text-lg">Benchmark abierto</p>
            <p className="text-white/50 text-sm mt-2">SHADE-MAS: benchmark reproducible para evaluar robustez multi-agente</p>
          </div>
        </div>
        <p className="mt-10 text-xl text-white/40">
          Target: ICML / NeurIPS / ICLR 2027
        </p>
      </div>
      <Notes>
        "Esto contribuye directamente a 4 areas prioritarias de Anthropic Fellows.
        El gap en la literatura esta documentado explicitamente en papers de NeurIPS 2025.
        Null results son publicables: si R0 menor a 1, los deployers saben que MAS son mas seguros
        de lo que temian."
      </Notes>
    </Slide>

    {/* ===== SLIDE 18: CLOSING ===== */}
    <Slide>
      <div className={`flex flex-col items-center justify-center h-full ${bg.accent} text-white`}>
        <h2 className="text-5xl font-bold mb-8">Discusion</h2>
        <div className="max-w-2xl text-center space-y-6">
          <p className="text-xl text-white/50">
            Puede un modelo comprometido corromper a los confiables?
          </p>
          <div className="h-px bg-white/10 w-48 mx-auto" />
          <p className="text-lg text-white/30">
            Enrique Flores &middot; enrique.flores@utec.edu.pe
          </p>
        </div>
      </div>
    </Slide>
  </>
)

export default slides
