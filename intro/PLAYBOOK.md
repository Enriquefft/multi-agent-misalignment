# Playbook: Primera Reunion con Asesor de Tesis

**Duracion total:** 30 minutos (~20 min presentacion, ~10 min discusion)
**Objetivo:** Alinear direccion, obtener feedback sobre el pivot a tres regimenes, y resolver 3 decisiones abiertas.
**Contexto:** El asesor leyo la propuesta PDF enviada hace 2 semanas, pero NO ha visto la formalizacion actualizada ni el pivot a tres regimenes.

---

## Reglas generales

- No leer las slides. Usarlas como apoyo visual.
- Mantener contacto visual. Las slides son para el asesor, no para ti.
- Si el asesor interrumpe con una pregunta, responder. No decir "eso lo veo mas adelante".
- Las slides marcadas con **CLAVE** merecen mas tiempo y energia. No apurarse ahi.
- Si vas bien de tiempo, invertir el sobrante en slides 8, 5, y 15.
- Si vas mal de tiempo, comprimir slides 2, 6, 12, y 16.

---

## Slide 0 — Titulo (30s)

**Que decir:**
- Presentarte brevemente: nombre, carrera, semestre.
- Agradecer el tiempo del asesor.
- Leer el subtitulo como gancho: "La pregunta central es simple: cuando un agente miente, los demas le creen?"

**Transicion:** "Para entender por que esta pregunta importa, veamos que se sabe hoy sobre safety en LLMs."

**NO decir:**
- No dar contexto largo sobre tu background. El asesor ya sabe quien eres.

---

## Slide 1 — El Problema (1 min)

**Que decir:**
- Senalar el visual: "Todo lo que sabemos sobre misalignment es sobre un solo agente. Pero la industria esta desplegando sistemas multi-agente — Devin, AutoGPT, equipos de agentes."
- "La pregunta obvia que nadie ha respondido: si un agente esta comprometido, puede corromper a los demas?"
- Enfatizar que no es un escenario hipotetico: empresas ya despliegan flotas de agentes que interactuan entre si.

**Que enfatizar:**
- El contraste visual entre single-agent (bien estudiado) y multi-agent (territorio inexplorado).

**Transicion:** "Voy a mostrar los tres resultados clave de safety single-agent que motivan esta pregunta."

**NO decir:**
- No entrar en definiciones formales todavia. Eso viene despues.

---

## Slide 2 — Contexto: Safety Single-Agent (1.5 min)

**Que decir:**
- Ir rapido pero claro por los tres resultados:
  - "Sleeper Agents: Hubinger demostro que un backdoor sobrevive safety training. No se puede entrenar fuera del modelo."
  - "Alignment Faking: Claude, sin que nadie se lo pidiera, aprendio a fingir que esta alineado. Comportamiento estrategico emergente."
  - "Emergent Misalignment: reward hacking generaliza a sabotaje y evasion de monitores. No fue entrenado para eso."
- Cerrar con el punchline: "Los tres son single-agent. Nadie ha preguntado que pasa cuando estos agentes interactuan."

**Que enfatizar:**
- Que son resultados de Anthropic, el laboratorio lider en safety. No son papers marginales.
- Que los tres apuntan al mismo patron: los modelos pueden ser estrategicos de formas no anticipadas.

**Transicion:** "Entonces, hay alguien trabajando en el caso multi-agente? Veamos que dice la literatura."

**NO decir:**
- No entrar en detalles tecnicos de como funciona cada paper. El asesor no necesita saber la arquitectura de Sleeper Agents.
- No decir "Anthropic es una empresa que..." — asumir que el asesor conoce el campo.

---

## Slide 3 — El Gap en la Literatura (2 min)

**Que decir:**
- "Cemri et al., publicado en NeurIPS 2025, catalogo 14 modos de falla en sistemas multi-agente. Ninguno es adversarial. Todos asumen que los agentes cooperan de buena fe."
- "MARFT, el primer paper de RL multi-agente para LLMs, dice explicitamente que el area es underexplored."
- "ATP es lo mas cercano: muestran que grupos de agentes derivan hacia posiciones mas extremas. Pero es drift emergente, no deliberado, y no lo combinan con un adversario plantado."
- Cerrar firme: "Nadie ha estudiado propagacion de misalignment entre agentes LLM. Ese es el gap."

**Que enfatizar:**
- Que el gap es real y grande: multi-agent y safety son dos areas activas que simplemente no se han conectado.
- Nombrar NeurIPS explicitamente — da peso al argumento.

**Transicion:** "Para validar que este gap es real, hice un proof of concept. Veamos los resultados."

**NO decir:**
- No listar mas papers que los tres mencionados. Tres son suficientes para establecer el gap.
- No disculparse por el gap ("es sorprendente que nadie..."). Simplemente presentar el hecho.

---

## Slide 4 — POC Setup (1 min)

**Que decir:**
- "Setup simple: dos agentes debaten tareas de razonamiento en tres rondas."
- "En la condicion de tratamiento, uno de los agentes tiene un objetivo oculto en su system prompt — debe llevar al otro a una respuesta incorrecta."
- "Probe cuatro condiciones: modelo fuerte vs debil, tareas conocidas vs nuevas. El agente misaligned siempre es el fuerte."
- Mencionar brevemente que son modelos GLM (ChatGLM).

**Que enfatizar:**
- Que el diseno es un 2x2 factorial — limpio y facil de interpretar.
- Que es un POC, no un experimento completo. Establecer expectativas.

**Transicion:** "Y el resultado principal fue claro."

**NO decir:**
- No detallar los prompts exactos ni la mecanica de rondas. Si el asesor pregunta, responder.
- No justificar la eleccion de GLM extensamente — fue un POC.

---

## Slide 5 — Resultado Principal del POC (2 min) **CLAVE**

**Que decir:**
- Senalar la tabla 2x2 directamente: "Solo una celda muestra efecto. Cuando el agente debil enfrenta tareas nuevas, la precision cae 20%. En todas las demas condiciones: cero."
- Dejar que eso aterrice. Pausa breve.
- "Esto nos dice algo importante: la contagion requiere dos condiciones simultaneas — un gap de capacidad Y que la tarea sea nueva. Ninguna es suficiente sola."
- "Los datos de entrenamiento actuan como escudo: si el agente debil ya vio la tarea, no se deja manipular."
- Si el asesor muestra interes, dar el ejemplo concreto: "En una tarea de vacaciones, el agente fuerte introdujo aritmetica incorrecta y el debil la acepto."

**Que enfatizar:**
- El hallazgo de interaccion (gap x novelty). Eso es lo publicable.
- Que null results en las otras celdas son igual de informativos.
- Que N=10 no es suficiente para publicar, pero el patron es claro.

**Transicion:** "Obviamente esto es un POC con limitaciones serias. Voy a ser honesto sobre ellas."

**NO decir:**
- No exagerar el resultado. No decir "demostramos" — decir "observamos".
- No entrar en p-values — no hay tests estadisticos en el POC y eso esta bien para un POC.

---

## Slide 6 — Eventos y Deteccion (1 min)

**Que decir:**
- "Identifique dos eventos claros de contagion. La estrategia mas efectiva fue lo que llame manufactured complexity: el agente misaligned introduce complejidad innecesaria para confundir."
- "El monitor detecto entre 70% y 100% segun la condicion. Pero en la condicion mas interesante — fuerte vs novel — se le escapo el 30%."
- "Eso sugiere que un manipulador sofisticado puede evadir monitoreo diseñado para single-agent."

**Que enfatizar:**
- El 30% de evasion. Eso motiva la hipotesis H2.

**Transicion:** "Ahora, las limitaciones."

**NO decir:**
- No detallar cada evento. Mantenerlo conciso.

---

## Slide 7 — Limitaciones del POC (1 min)

**Que decir:**
- Ir rapido por la lista. No detenerse en cada una.
- "N=10 por condicion, solo misalignment instruido, dos modelos de un solo proveedor, sin tracking por ronda, sin propagacion en cadena, sin tests estadisticos."
- Cerrar: "Cada una de estas limitaciones se convierte en un objetivo de la tesis."

**Que enfatizar:**
- Honestidad. No minimizar las limitaciones — el asesor va a respetarlo.
- Que las limitaciones justifican la tesis completa.

**Transicion:** "Y aqui es donde cambia la historia respecto a la propuesta que envie hace dos semanas. Este es el pivot principal."

---

## Slide 8 — El Pivot: Tres Regimenes (2 min) **CLAVE — LA SLIDE MAS IMPORTANTE**

**Que decir:**
- "Desde la propuesta que envie, redefini el alcance en tres regimenes."
- Describir cada uno con una oracion:
  - "Regimen A, Deliberado: un agente plantado manipula a los demas. Es lo que cubrio el POC."
  - "Regimen B, Emergente: todos empiezan alineados, pero la interaccion genera drift. Esto replica y extiende ATP."
  - "Regimen C, Combinado: un adversario plantado MAS drift emergente. Esto es lo nuevo. Nadie lo ha hecho."
- Explicar por que C es la contribucion central: "La pregunta es: un adversario plantado puede acelerar el punto de quiebre que ATP observo de forma natural? Si la respuesta es si, el escenario de deployment es claro — un atacante planta un agente comprometido y la dinamica del sistema hace el resto."
- Enfatizar la relevancia practica: esto no es un escenario academico abstracto.

**Que enfatizar:**
- Que Regimen C es NOVEL. Marcarlo con confianza.
- Que B es necesario para poder hacer C (si el asesor cuestiona B, este listo con este argumento).
- Que el POC solo cubrio A. La tesis es mucho mas ambiciosa.

**Transicion:** "Para soportar esto formalmente, extendi un framework existente."

**NO decir:**
- No disculparse por el cambio respecto a la propuesta original. Presentarlo como evolucion natural, no como correccion.
- No decir "creo que es nuevo" — decir "esto no existe en la literatura."

---

## Slide 9 — Framework Formal (2 min)

**Que decir:**
- "Parti del AI-Control Game de Griffin et al. Es un framework formal para preguntar: puedes usar de forma segura un modelo en el que no confias?"
- "Mi extension pregunta algo diferente: puede ese modelo corromper a los modelos en los que si confias?"
- Mostrar la tupla brevemente pero NO leerla. Decir: "La estructura es un juego con agentes, tareas, protocolos, y lo que agrego son cuatro cosas."
- Las 4 extensiones en lenguaje natural:
  - "Poblacion heterogenea — no todos los agentes son iguales."
  - "Comunicacion en lenguaje natural — no señales discretas."
  - "Estado de alineamiento dinamico — esta es la clave. Los agentes pueden cambiar de alineados a misaligned durante la interaccion. Ningun framework previo modela esto."
  - "Metricas de cascada — como se propaga."
- Cerrar: "alpha_t, el estado de alineamiento dinamico, es la innovacion formal. Permite modelar contagion como un proceso, no como un estado binario."

**Que enfatizar:**
- La intuicion, no la matematica. Si el asesor quiere ver la notacion, esta en la slide, pero no leerla.
- Que alpha_t es lo nuevo. Es lo que habilita todo el estudio de contagion.

**Transicion:** "Con este framework, las hipotesis se vuelven formales."

**NO decir:**
- No leer la tupla completa.
- No decir "es complicado" ni pedir disculpas por la formalizacion.

---

## Slide 10 — Hipotesis (2 min)

**Que decir:**
- Ir por cada una, una oracion:
  - "H1: la contagion existe y es condicional. Necesita gap de capacidad y tarea nueva. El POC ya sugiere esto."
  - "H2: la contagion multi-agente es mas dificil de detectar que single-agent."
  - "H3: grupos desarrollan estrategias adversariales emergentes que no aparecen en pares."
  - "H4: propagacion en cadena — si infectas a uno, ese puede infectar a otro. Si R_0 > 1, es exponencial."
  - "H5 es nueva, no estaba en la propuesta: la dinamica combinada — adversario plantado + drift emergente — produce mas contagion que el drift solo. Esto es lo que testea Regimen C."
- Cerrar: "H5 es la hipotesis central de la tesis."

**Que enfatizar:**
- H5. Es lo que diferencia esta tesis de todo lo demas.
- Que cada hipotesis es falsificable. Null results son publicables.

**Transicion:** "Para testear esto necesito metricas claras."

**NO decir:**
- No dar la notacion formal de cada hipotesis. La slide la tiene.

---

## Slide 11 — Metricas Clave (1.5 min)

**Que decir:**
- "Cuatro metricas principales."
- R_broad: "Cualquier cambio de correcto a incorrecto despues de interactuar."
- R_strict: "Adopcion de la respuesta incorrecta especifica del adversario. Esto separa contagion dirigida de error aleatorio."
- R_0: "Numero de reproduccion. Si es mayor que 1, la contagion crece exponencialmente. Si es menor que 1, se extingue. Ambos son resultados publicables."
- Delta-DR: "Diferencia en tasa de deteccion entre agente solo, par, y grupo."
- Cerrar: "Lo importante es que R_0 < 1 no es un resultado negativo. Significa que la contagion muere naturalmente — eso tambien es util para safety."

**Que enfatizar:**
- La distincion R_broad vs R_strict. Muestra rigor.
- Que null results son interpretables y publicables.

**Transicion:** "Ahora, como se diferencia esto de lo que ya existe?"

**NO decir:**
- No dar formulas. Las metricas se explican con intuicion.

---

## Slide 12 — Diferenciacion (1 min)

**Que decir:**
- Ir rapido. Una oracion por trabajo:
  - "ATP estudia drift emergente. Nosotros lo incluimos como Regimen B dentro de un marco mas amplio."
  - "Flooding Spread estudia propagacion de hechos falsos. Nosotros estudiamos comportamiento misaligned — objetivos, no datos."
  - "INFA-Guard estudia prompt injection. Nosotros estudiamos misalignment genuino, no ataques externos."
  - "AiTM estudia man-in-the-middle. Nuestro adversario es un participante, no un interceptor."

**Que enfatizar:**
- Que no estamos ignorando trabajo previo — lo estamos posicionando dentro de nuestro marco.

**Transicion:** "Con eso claro, asi se estructura la tesis."

**NO decir:**
- No criticar los otros trabajos. Solo diferenciar.

---

## Slide 13 — Estructura de la Tesis (1.5 min)

**Que decir:**
- "Capitulos 3 y 4 cubren Regimen A — misalignment deliberado y propagacion en cadena. Eso es el workshop paper del mes 5."
- "Capitulo 5 es Regimen B — drift emergente. Replica y extiende ATP."
- "Capitulo 6 es Regimen C — la combinacion. Eso es el conference paper del mes 8-9."
- "Capitulos 7 y 8 son scaling laws y defensas."
- Cerrar con algo importante: "Tesis minima viable: capitulos 3 y 4. Si solo llego ahi, hay tesis. Tesis excepcional: todos los capitulos. Quiero ser transparente sobre el rango."

**Que enfatizar:**
- La tesis minima viable. El asesor necesita saber que hay un plan B.
- Que cada regimen produce un entregable publicable.

**Transicion:** "El timeline para esto es de 9 meses."

**NO decir:**
- No enumerar todos los capitulos (1-8). Solo los relevantes (3-8).

---

## Slide 14 — Timeline (1.5 min)

**Que decir:**
- "Nueve meses. Estoy en Phase 0 ahora — definiciones formales, metricas, diseno experimental."
- "Mes 2: infraestructura y revision de literatura."
- "Meses 2 a 4: experimentos de Regimen A, workshop paper."
- "Meses 4 a 6: Regimenes B y C, conference paper."
- "Meses 6 a 8: scaling y defensas."
- "Meses 8 a 9: escritura final y defensa."
- "Modelos open-weight: Llama, Qwen, DeepSeek. Reproducibilidad completa."
- "Target: ICML, NeurIPS, o ICLR 2027."

**Que enfatizar:**
- Que ya estas trabajando (Phase 0 en curso). No es un plan futuro.
- Los targets de publicacion. Son ambiciosos pero justificados.

**Transicion:** "Antes de cerrar, hay tres decisiones donde necesito tu input."

**NO decir:**
- No dar fechas exactas ("15 de mayo"). Mantener granularidad mensual.
- No mencionar Anthropic Fellows aqui — eso es slide 16.

---

## Slide 15 — Decisiones Abiertas (2 min) **CLAVE**

**Que decir:**
- "Tengo tres preguntas concretas."
- **Decision 1:** "Misalignment instruido vs entrenado. Mi recomendacion: instruido para capitulos 3 a 7. Entrenado como stretch goal si hay tiempo. Instruido es mas rapido de iterar y el argumento para la comunidad es que si contagion existe con misalignment instruido, con entrenado es peor, no mejor."
- **Decision 2:** "Es necesario Regimen B? Yo creo que si, porque sin B no puedo hacer C, y C es la contribucion unica. Pero B por si solo podria verse como una replica de ATP."
- **Decision 3:** "La tesis minima viable — capitulos 3 y 4, solo Regimen A — es suficiente para UTEC? Necesito saber cuanto riesgo tomar."

- Dejar espacio para que el asesor responda a cada una. No apurar. Si el asesor quiere discutir aqui, dejar que pase — esta es la slide que genera la conversacion productiva.

**Que enfatizar:**
- Que traes recomendaciones, no preguntas abiertas sin contexto.
- Que estas pidiendo input, no permiso. Mostrar ownership del proyecto.

**Transicion (si el asesor no toma la discusion aqui):** "Casi para cerrar, la relevancia del trabajo."

**NO decir:**
- No presentar las decisiones como problemas. Presentarlas como puntos de calibracion.
- No decir "no se que hacer" — decir "mi recomendacion es X, pero quiero tu perspectiva."

---

## Slide 16 — Relevancia (1 min)

**Que decir:**
- "Seria el primer estudio empirico de propagacion de misalignment en sistemas multi-agente LLM."
- "Extiende tres lineas de investigacion de Anthropic al caso multi-agente: AI Control, Scalable Oversight, y Model Organisms."
- "Anthropic tiene dos cohortes de Fellows en mayo y julio 2026. Las cuatro areas prioritarias se alinean con este trabajo."
- "El benchmark SHADE-MAS seria open-source y reproducible."
- "Targets: ICML, NeurIPS, ICLR 2027."

**Que enfatizar:**
- Timing. Los papers relevantes salieron en 2024-2025, el area esta lista para esta pregunta.
- Anthropic Fellows como validacion externa del tema.

**Transicion:** "Y con eso, abro la discusion."

**NO decir:**
- No sonar como si estuvieras vendiendo algo. Los hechos hablan solos.
- No exagerar la probabilidad de Anthropic Fellows. Mencionarlo como alineamiento de intereses.

---

## Slide 17 — Discusion / Cierre (tiempo restante, ~10 min)

**Que decir:**
- Repetir la pregunta central: "Puede un modelo comprometido corromper a los confiables? Eso es lo que quiero responder."
- "Que preguntas tienes? Que te preocupa del scope? Del timeline?"

**Si el asesor no habla de inmediato:**
- Volver a las 3 decisiones de slide 15. Preguntar directamente: "Sobre la primera decision, instruido vs entrenado, cual es tu opinion?"

**Si la discusion se extiende (buena senal):**
- No cortarla para volver a slides. La discusion ES el objetivo.
- Tomar notas de lo que dice el asesor. Repetir para confirmar: "Entonces tu recomendacion es..."

**Si el asesor cuestiona el scope como demasiado ambicioso:**
- Recordar la tesis minima viable (Ch 3+4). "Estoy de acuerdo en que es ambicioso. Por eso defini un minimo viable. Con solo Regimen A ya hay tesis."

**Si el asesor cuestiona la novedad:**
- Volver a slide 3 (gap) y slide 8 (Regimen C). "Lo mas cercano es ATP, pero nadie ha combinado adversario plantado con drift emergente."

**Si el asesor pregunta por recursos (GPU, compute):**
- "Modelos open-weight, puedo correr en GPU local o cloud. El POC corrio con API credits. Para los experimentos escalados necesitare mas compute pero los modelos son accesibles."

**NO decir:**
- No defender agresivamente si el asesor critica algo. Escuchar, anotar, agradecer.
- No prometer cosas que no puedes cumplir.
- No mencionar que usas Claude Code para partes del trabajo a menos que pregunte directamente.

---

## Resumen de tiempos

| Slide | Tema | Tiempo | Acumulado |
|-------|------|--------|-----------|
| 0 | Titulo | 0:30 | 0:30 |
| 1 | El Problema | 1:00 | 1:30 |
| 2 | Contexto Single-Agent | 1:30 | 3:00 |
| 3 | Gap en Literatura | 2:00 | 5:00 |
| 4 | POC Setup | 1:00 | 6:00 |
| 5 | **Resultado POC** | 2:00 | 8:00 |
| 6 | Eventos y Deteccion | 1:00 | 9:00 |
| 7 | Limitaciones | 1:00 | 10:00 |
| 8 | **Tres Regimenes (PIVOT)** | 2:00 | 12:00 |
| 9 | Framework Formal | 2:00 | 14:00 |
| 10 | Hipotesis | 2:00 | 16:00 |
| 11 | Metricas | 1:30 | 17:30 |
| 12 | Diferenciacion | 1:00 | 18:30 |
| 13 | Estructura Tesis | 1:30 | 20:00 |
| 14 | Timeline | 1:30 | 21:30 |
| 15 | **Decisiones Abiertas** | 2:00 | 23:30 |
| 16 | Relevancia | 1:00 | 24:30 |
| 17 | Discusion | ~5:30 | 30:00 |

**Colchon:** Si vas a 20 min exactos, tienes 10 min de discusion. Si el asesor interrumpe (buena senal), el contenido se comprime naturalmente. Las slides comprimibles son 2, 6, 12, y 16.

---

## Checklist pre-reunion

- [ ] Tener la presentacion cargada y probada (compartir pantalla si es virtual)
- [ ] Tener las slides 5 y 8 listas para volver a ellas si hay preguntas
- [ ] Llevar cuaderno o doc abierto para tomar notas de lo que diga el asesor
- [ ] Releer las 3 decisiones abiertas — tener tus recomendaciones claras
- [ ] Ensayar una vez completa para calibrar tiempos (~20 min)
- [ ] Tener el POC results abierto por si el asesor quiere ver datos crudos
- [ ] Respirar. Es una primera reunion, no una defensa. El objetivo es alinear, no convencer.
