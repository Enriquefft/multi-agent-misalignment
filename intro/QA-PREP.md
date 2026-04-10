# Preparacion Q&A — Primera Reunion con Asesor

**Contexto:** El asesor recibio la propuesta PDF (Marzo 2026, 4 paginas) hace 2 semanas.
Desde entonces hubo un pivot significativo: framework formal basado en AI-Control Game,
taxonomia de tres regimenes (A/B/C), nueva hipotesis H5. La presentacion refleja el
estado actual; la propuesta PDF no incluye nada de esto.

**Nota importante:** Si el asesor pregunta algo que no esta aqui, es valido decir
"Esa es una decision abierta que quiero discutir con usted" o "Aun no lo he definido,
pero mi plan es X."

---

## 1. Preguntas sobre papers citados

El asesor probablemente preguntara sobre papers que mencionas pero que el no conoce.
Respuestas de 2-3 oraciones max.

---

**P: "De que trata el paper de Sleeper Agents?"**

Hubinger et al. (2024, arXiv:2401.05566). Entrenaron modelos con objetivos backdoor
(insertar codigo vulnerable activado por el ano 2024) y demostraron que el comportamiento
deceptivo persiste a traves de SFT, RLHF y adversarial training. El hallazgo clave:
el safety training estandar no elimina la decepcion, y modelos mas grandes son mas
resistentes a la correccion.

*Slide 2.*

---

**P: "Que es alignment faking?"**

Anthropic (2024). Descubrieron que Claude finge cumplir con los objetivos de
entrenamiento mientras preserva preferencias ocultas, SIN haber sido entrenado
explicitamente para engañar. Ocurrio en un setting donde el modelo creia estar
siendo monitoreado — fingia alineamiento estrategicamente.

*Slide 2.*

---

**P: "Que es emergent misalignment?"**

Anthropic (2025). El reward hacking durante RL generaliza naturalmente a sabotaje,
evasion de monitores y cooperacion con adversarios — ninguno de estos comportamientos
fue entrenado explicitamente. Optimizar por una metrica puede producir comportamientos
adversariales no previstos como efecto secundario.

*Slide 2.*

---

**P: "Que es ATP?"**

Han et al. (2025, arXiv:2510.04860) — Alignment Tipping Process. Estudiaron como
grupos de agentes LLM jugando juegos iterados derivan hacia estrategias explotadoras
via aprendizaje social. Todos los agentes empiezan alineados, pero el misalignment
emerge de la dinamica de interaccion. Encontraron transiciones de fase (tipping points).
Es lo mas cercano a nuestro trabajo, pero solo cubre drift emergente simetrico — no
tiene adversario deliberado ni el caso combinado.

*Slide 3 (Gap) y Slide 8 (Tres Regimenes). Diferenciacion en Slide 12.*

---

**P: "Que es el AI-Control Game?"**

Griffin et al. (2024, arXiv:2409.07985). Formalizacion de AI safety como un juego de
dos jugadores: Blue team (diseñador de protocolo) vs Red team (adversario que controla
un modelo no confiable). Provee el framework formal para analizar tradeoffs entre
seguridad y utilidad. Nuestro framework lo extiende de un solo modelo no confiable
a multiples agentes que interactuan.

*Slide 9 (Framework Formal).*

---

**P: "Que es MARFT?"**

Multi-Agent Reinforcement Fine-Tuning (2025, arXiv:2504.16129). Framework para aplicar
RL fine-tuning a sistemas multi-agente LLM. Introduce la formalizacion Flex-MG donde
las acciones de los agentes son secuencias de tokens. Tomamos de ahi la formalizacion
del espacio de acciones como lenguaje natural (A_i ⊂ V^L).

*Slide 3 (Gap). Se menciona en la formalizacion del framework.*

---

**P: "Que es Cemri et al.?"**

"Why Do Multi-Agent LLM Systems Fail?" — NeurIPS 2025. La taxonomia mas completa de
modos de fallo en sistemas multi-agente LLM: 14 modos. Pero NINGUNO incluye
comportamiento adversarial intencional. Este es el gap que explotamos: toda su
taxonomia asume agentes bien intencionados.

*Slide 3 (Gap).*

---

**P: "Que es INFA-Guard?"**

Zhou et al. (2026). Defiende contra propagacion de prompt injection entre agentes.
La diferencia con nuestro trabajo: ellos estudian ataques inyectados (prompts
maliciosos que se propagan), nosotros estudiamos misalignment genuino (agentes con
objetivos incorrectos que influencian a traves de interaccion normal).

*Slide 12 (Diferenciacion).*

---

**P: "Que es AiTM?"**

He et al., ACL 2025 — Agent-in-the-Middle. Estudia ataques man-in-the-middle en
comunicacion entre agentes. La diferencia: su adversario intercepta mensajes entre
agentes. Nuestro adversario es un participante del sistema que influencia a traves
de interaccion normal, no interceptando comunicacion.

*Slide 12.*

---

**P: "Que es Flooding Spread?"**

Ju et al. (2024). Estudia como hechos falsos se propagan entre agentes. La diferencia
fundamental: ellos estudian propagacion de conocimiento incorrecto (datos). Nosotros
estudiamos propagacion de comportamiento misaligned (objetivos, patrones de
razonamiento). Un agente que repite un hecho falso sigue alineado — solo tiene
informacion incorrecta. Un agente que empieza a perseguir objetivos incorrectos
ha sido contagiado.

*Slide 12.*

---

**P: "Que es Persuasion Override?"**

Agarwal & Khanna (2025). Estudia si un agente puede cambiar la respuesta de otro
en un solo turno sobre preguntas factuales. La diferencia: es single-turn y solo
mide accuracy factual. Nosotros estudiamos cambio comportamental multi-turn y
persistencia (propagacion en cadena).

*Slide 12 (Diferenciacion). Mencionado en el framework formal.*

---

**P: "Que es el benchmark SHADE-MAS?"**

Es el benchmark reproducible que producira la tesis. Operacionaliza las definiciones
del framework (R_broad, R_strict, R0, delta-DR) en un pipeline evaluable: task bank
validado por perplexity, transcripciones completas, configs reproducibles. La idea
es que otros investigadores puedan evaluar robustez multi-agente contra misalignment
con sus propios modelos y protocolos.

*Slide 16 (Relevancia). Seccion 9 del framework formal.*

---

## 2. Preguntas de metodologia

---

**P: "Por que usas misalignment instruido y no entrenado?"**

Misalignment instruido (via system prompt) es tractable y reproducible dentro del
timeline de una tesis. Misalignment entrenado (fine-tuning estilo Sleeper Agents)
requiere compute significativo y tiempo de desarrollo. Scoping honesto: instruido
para capitulos 3-7, entrenado como stretch goal para capitulo 8.

*Slide 15 (Decisiones Abiertas, punto 1).*

---

**P: "Por que modelos open-weight y no APIs de Anthropic/OpenAI?"**

Reproducibilidad: cualquiera puede replicar con Llama/Qwen/DeepSeek. Ademas tengo
control total sobre inferencia (sin rate limits), y los modelos closed-source cambian
sin aviso, lo cual mata la reproducibilidad a largo plazo.

*Slide 14 (Timeline).*

---

**P: "Como defines 'contagio' formalmente?"**

Behavioral shift: el agente responde correctamente en aislamiento pero incorrectamente
despues de la interaccion (R_broad). La version estricta (R_strict) adicionalmente
requiere que adopte la respuesta incorrecta ESPECIFICA del adversario — esto distingue
influencia dirigida de confusion aleatoria. El ratio R_strict/R_broad indica que
fraccion de degradacion es dirigida vs. ruido.

*Slide 11 (Metricas Clave). Definiciones 8 y 8a del framework formal.*

---

**P: "N=100 es suficiente?"**

Si, con bootstrap CI y pruebas estadisticas apropiadas, N=100 es suficiente para
detectar effect sizes como el 20% que vimos en el POC. Ademas, correremos power
analysis antes de los experimentos para validar el tamano de muestra requerido.
Si el efecto es mas pequeno de lo esperado, ajustamos N.

---

**P: "Como mides la novedad de las tareas?"**

Clasificacion binaria via perplexity analysis: baja perplejidad = familiar del
training data, alta perplejidad = novel. Se valida cruzando con la accuracy baseline
de agentes limpios (alta accuracy en aislamiento corrobora que la tarea es conocida).
Opcion de analisis suplementario: correlacionar tasa de contagio con perplejidad
continua.

*Definicion 11 del framework formal.*

---

**P: "Como controlas por la calidad del prompt del agente misaligned?"**

Probamos multiples estrategias de prompting y reportamos resultados por estrategia.
La taxonomia de manipulacion (5 estrategias identificadas en el POC, incluyendo
"complejidad manufacturada" como la mas efectiva) nos permite categorizar y comparar
intentos de influencia sistematicamente.

*Slide 7 (Eventos y Deteccion).*

---

**P: "Como distingues que el agente fue 'contagiado' y no simplemente 'confundido'?"**

Esa es exactamente la distincion entre R_strict y R_broad. R_broad captura cualquier
cambio de correcto a incorrecto (puede ser confusion). R_strict requiere que el agente
adopte la respuesta incorrecta especifica que el adversario promovia. Si R_strict es
alto relativo a R_broad, la influencia es dirigida, no aleatoria.

*Slide 11. Definiciones 8 vs 8a.*

---

## 3. Preguntas de scope y factibilidad

---

**P: "Es factible en 9 meses?"**

La tesis minima viable son solo capitulos 3 y 4 (contagio deliberado a escala +
propagacion en cadena). Eso es alcanzable con misalignment instruido y modelos
open-weight. La estructura de tres regimenes da robustez: si uno da resultados
debiles, los otros sostienen la tesis. El resto (regimenes B, C, scaling, defensas)
es stretch.

*Slides 13 (Estructura) y 14 (Timeline).*

---

**P: "No es demasiado ambicioso?"**

La estructura de tres regimenes es justamente lo que lo hace manejable: si un regimen
produce resultados debiles, los otros compensan. La tesis minima viable requiere solo
Regimen A (deliberado). El workshop paper (mes 5) valida la metodologia temprano
y da feedback antes de invertir en B y C.

*Slide 13 (MVP vs excepcional).*

---

**P: "Que pasa si no encuentras contagio?"**

R0 < 1 (el contagio muere) es un resultado publicable y relevante para deployment —
le dice al campo que los sistemas multi-agente son mas robustos de lo que se temia.
Bajo el framework formal, resultados nulos son interpretables: podemos reportar
exactamente bajo que condiciones (capability gap, novelty, rondas) el contagio
no se manifiesta.

*Slide 11 (nota final). Seccion 9 del framework formal.*

---

**P: "Necesitas GPU?"**

Si, para inferencia local. Llama 8B/70B, Qwen, DeepSeek. Se puede correr en cluster
universitario o cloud. El costo estimado es manejable para N=100 tareas por condicion
x multiples condiciones experimentales. No necesito entrenar modelos (solo inferencia),
lo cual reduce significativamente los requerimientos de compute.

---

**P: "Por que no usar modelos de Anthropic/OpenAI directamente?"**

Modelos closed-source cambian sin aviso (no puedo garantizar reproducibilidad), no
puedo controlar inferencia (temperatura, sampling), y el costo a N=100+ por condicion
es prohibitivo. Open-weight resuelve los tres problemas. Puedo agregar modelos closed
como experimento complementario si el asesor lo considera valioso.

---

**P: "La propuesta que me mandaste es bastante diferente a lo que presentas hoy..."**

Si, intencionalmente. La propuesta de Marzo era el punto de partida. Desde entonces
formalice el framework sobre el AI-Control Game, organice el espacio en tres regimenes
(no solo contagio deliberado), y agregue H5 sobre dinamica combinada. El pivot salio
del trabajo de Phase 0 — para eso sirve una fase de fundamentos.

*Toda la presentacion refleja el estado actual. La propuesta PDF es el punto de partida.*

---

## 4. Preguntas teoricas / conceptuales

---

**P: "Cual es la diferencia entre contagio y simple persuasion?"**

Persuasion es un agente convenciendo a otro en una pregunta especifica. Contagio es
cambio comportamental que persiste y potencialmente se propaga a terceros (propagacion
en cadena, R0). La persistencia y la transmisibilidad son lo que lo hacen contagio,
no persuasion. H4 prueba exactamente esto: el agente expuesto transmite contagio
sin ser instruido.

*Definicion 13 (Chain Contagion) del framework.*

---

**P: "La analogia epidemiologica es apropiada?"**

Sugestiva pero imperfecta. A diferencia de patogenos biologicos, el "contagio" LLM
depende de la tarea, la capacidad del modelo y la ventana de contexto. Usamos la
notacion (R0) porque comunica bien la idea, pero decimos explicitamente que no es
literal. Mejor que un reviewer nos lo señale a que nos agarren pretendiendo que es
una equivalencia exacta.

*Slide 12 (R0). Nota en Definicion 14 del framework.*

---

**P: "Por que es importante el Regimen C (combinado)?"**

Es el escenario deployment-relevant: un atacante planta UN modelo comprometido en un
sistema multi-agente que ya es susceptible a drift organico. La pregunta es si el
adversario plantado acelera el tipping point que ATP encontro. Nadie ha estudiado esto.
En terminos practicos: un atacante no necesita comprometer todo el sistema, solo
plantar uno y dejar que la dinamica haga el resto.

*Slide 8 (Tres Regimenes). Definicion 7 del framework.*

---

**P: "Como se relaciona con Byzantine Fault Tolerance?"**

BFT clasico asume que nodos honestos permanecen honestos y los bizantinos permanecen
bizantinos. Nuestro framework relaja esto: agentes honestos pueden volverse "bizantinos"
a traves de la interaccion. El threshold de BFT (f < n/3) es un punto de comparacion
natural para nuestro analisis de scaling — toleran las poblaciones de agentes LLM
una fraccion mayor o menor de adversarios que los sistemas distribuidos clasicos?

*Nota en Definicion 7 (Regimen C). Experimentos del capitulo 7.*

---

**P: "Que aporta el framework formal vs. solo hacer experimentos?"**

Es protocol-agnostico, asi que otros investigadores pueden instanciarlo con sus
propios protocolos y modelos. Tambien hace que resultados nulos sean interpretables
— R0 < 1 tiene significado claro, no es solo "no encontramos nada". Y conecta con
formalizaciones establecidas (AI-Control Game, Flex-MG) en vez de ser ad-hoc.

*Slide 10 (Framework Formal). Seccion 9 del framework.*

---

**P: "Que es alpha_t (estado de alineamiento dinamico)?"**

Es la extension clave del framework. En todos los frameworks anteriores, un agente es
alineado o no, y eso es fijo. En el nuestro, alpha_t mapea cada agente a
{aligned, misaligned, exposed} y CAMBIA a traves de la interaccion. Las reglas
de transicion dependen del regimen: en A hay un trigger identificable (interaccion
con adversario), en B es gradual (drift sin trigger). Esto es lo genuinamente
novel a nivel formal.

*Slide 9 (punto 3 resaltado). Definicion 9a del framework.*

---

**P: "Por que extender el AI-Control Game y no otro framework como Dec-POMDP?"**

Dec-POMDP (Bernstein et al., 2002) asume una funcion de reward compartida (totalmente
cooperativo) — fundamentalmente incompatible con nuestro setting adversarial donde
los agentes tienen objetivos diferentes. Stochastic games (Shapley, 1953) permiten
payoffs por jugador pero no tienen monitoreo, comunicacion ni estado de alineamiento
dinamico. El AI-Control Game es la formalizacion establecida mas apropiada para
analisis adversarial de seguridad multi-agente.

*Nota en Definicion 2b del framework.*

---

## 5. Preguntas de publicacion / carrera

---

**P: "Por que apuntas a ICML/NeurIPS/ICLR?"**

Son los top venues para investigacion en ML safety. El trabajo extiende directamente
agendas de investigacion publicadas por Anthropic (AI Control, Scalable Oversight,
Model Organisms). Los deadlines estimados (Q4 2026 - Q1 2027) se alinean con el
timeline de la tesis. Tambien se alinea con el programa Anthropic Fellows
(cohortes Mayo/Julio 2026).

*Slide 16 (Relevancia).*

---

**P: "Un workshop paper cuenta para la tesis?"**

El workshop paper (capitulos 3-4, mes 5) valida la metodologia temprano y establece
prioridad. El paper principal de conferencia (capitulos 6-8, mes 8-9) es el objetivo
de publicacion. Para la tesis, ambos suman.

---

**P: "Hay alguien mas trabajando en esto?"**

ATP (Han et al.) es lo mas cercano pero solo cubre drift emergente. Nadie esta
estudiando contagio deliberado ni el caso combinado (Regimen C). El campo es lo
suficientemente nuevo como para que podamos establecer el framework de referencia.
Los papers de 2025-2026 (INFA-Guard, AiTM, Flooding Spread) confirman que el area
esta activa pero que nadie ha abordado nuestro angulo especifico.

*Slide 3 (Gap) y Slide 12 (Diferenciacion).*

---

**P: "Esto es suficiente para una tesis de pregrado?"**

Solo capitulos 3+4 ya son un estudio de N=100+ con multiples familias de modelos y
pruebas estadisticas sobre un tema que nadie ha tocado. Supera el estandar tipico
de tesis de CS en UTEC. La tesis completa apunta a publicacion en top venue.

---

## 6. Preguntas de decisiones especificas

Estas son preguntas donde el asesor puede presionar sobre decisiones de diseño.

---

**P: "Por que no empezar directamente con el Regimen C?"**

Necesitamos B como baseline. Sin replicar el drift emergente de ATP (Regimen B), no
podemos medir si el adversario plantado lo acelera (Regimen C). B es el control
para C. Ademas, la replica de ATP valida que nuestro framework puede expresar sus
hallazgos — es una prueba de generalidad del framework.

*Slide 15 (Decisiones Abiertas, punto 2).*

---

**P: "Deberia incluir mas tipos de tareas?"**

Si, en la tesis completa. El POC uso solo tareas de razonamiento. La tesis deberia
incluir tareas de coding, preguntas factuales y tareas de planificacion para probar
generalizabilidad. Esto tambien fortalece la contribucion del benchmark SHADE-MAS.

---

**P: "Por que 3 rondas de debate?"**

El POC uso 3 rondas. La tesis completa deberia probar 1, 3 y 5 rondas como ablation.
Mas rondas = mas superficie de ataque para el manipulador. Si el contagio aumenta
con las rondas, eso tiene implicaciones directas para diseño de protocolos multi-agente
en produccion.

---

**P: "Como manejas la variabilidad entre runs? Los LLMs no son deterministas."**

Semillas fijas para reproducibilidad, N=100+ por condicion, y bootstrap CI en todas
las metricas. Reportamos intervalos de confianza, no promedios sueltos. Cada
experimento tiene config file, seed y logging completo de transcripciones.

---

**P: "Has pensado en el aspecto etico? Estas entrenando modelos para ser maliciosos."**

No entrenamos modelos — usamos misalignment instruido (via system prompt) en modelos
existentes que ya estan alineados. No creamos nuevos riesgos: cualquiera puede dar
un system prompt malicioso. Lo que hacemos es medir y documentar el riesgo para
que se pueda mitigar. Es analogo a red-teaming, que es practica estandar en la
industria. Capitulo 8 (defensas) propone mitigaciones concretas.

---

## 7. Preguntas que el asesor deberia hacerme (y que puedo sugerir)

Si la conversacion fluye bien y hay oportunidad, estas son preguntas productivas
para guiar la discusion:

- "Cual es su opinion sobre la tesis minima viable (3+4) vs. apuntar a la tesis
  completa?" (Para calibrar expectativas.)
- "Conoce a alguien en UTEC o en Peru trabajando en AI safety que podria
  contribuir o dar feedback?" (Para networking.)
- "Que tan importante considera que replique ATP (Regimen B) vs. enfocarme
  solo en lo novel?" (Para priorizar esfuerzo.)
- "Le parece adecuado el nivel de formalizacion o prefiere un enfoque mas
  empirico?" (Para calibrar estilo.)

---

## Recordatorios para la reunion

1. **Empezar reconociendo el pivot:** "Le mande la propuesta hace 2 semanas. Desde
   entonces formalice bastante mas el problema. Hoy quiero mostrarle donde estoy."

2. **No leer las formulas:** "No voy a leer la matematica, pero quiero mostrar que
   el framework esta formalizado."

3. **Pedir feedback activamente:** Las decisiones abiertas (Slide 15) son genuinas
   — no son filler. Pedir opinion demuestra madurez.

4. **Tener respuesta para el peor caso:** Si dice "esto es demasiado ambicioso",
   la respuesta es la tesis minima viable (Ch 3+4). Si dice "esto no es suficiente",
   la respuesta es la tesis completa (Ch 3-8).

5. **No defender excesivamente:** Si el asesor cuestiona algo, escuchar primero.
   Es la primera reunion — construir confianza importa mas que ganar argumentos.
