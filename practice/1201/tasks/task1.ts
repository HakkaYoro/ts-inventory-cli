// ═══════════════════════════════════════════════════════════════
// TASK D43 — MAR 1-DIC · Fase 4 día 5 — EL PEDIDO APRENDE A SER UN PEDIDO
// ESTADO: PARTE 1, día 2 ABIERTO (retomo suave dom 27: predicción de tsc de
// B.1 escrita, sin código; lun 28 Anki sin task, mar 29 traslado sin task;
// día 2 = MIÉ 30 en casa, después de desayunar). Parte 2 = a recalendar
// al cierre del día 2: lo que queda
// afuera del API (el test del dominio en order-frontend, la forma del
// GET y la pantalla /pedidos). Repos al cierre del lun 30-nov:
// order-api dbe4a55 (spec 8 verdes + 1 todo, push OK). DB consultada
// hoy en copia (solo lectura): 212 pedidos, 11 clientes, precio NULL en
// los 212, item lleno en los 212, clienteId lleno en los 212.
//
// Contexto: desde el jueves tu API guarda pedidos a medias. POST /orders
// da 500 (NOT NULL: order.item) y GET /orders responde objetos sin id,
// sin item y sin cliente — por eso tu /pedidos muestra «Cliente sin
// nombre». La causa está en tres líneas: OrderDelNegocio solo conoce
// cantidad, precio y total (domain/entities/order.entity.ts líneas 5-7).
// Hoy el agregado crece, el adapter guarda y lee el pedido COMPLETO y
// el POST responde 201. Son 3 archivos tuyos de order-api (dominio,
// adapter, service) + 2 tests del spec. Un paso por ronda, con la
// salida pegada después de cada uno.
//
// ═══ REIMU (Dic 29, mar ~19:55 — registro del despacho: lun 28 y mar 29 sin task. LEELO EL MIÉRCOLES ANTES DE EMPEZAR) ═══
// Lunes: Anki sí, task no (casa de tu papá, sin privacidad). Martes: sin task ni Anki
// (cita cancelada, traslado, llegaste a casa ~19:40). Los dos días van a la cuenta sin
// nota ni cobro. order-api sigue en 8270746, la entity intacta. DRIFT_BASE 89, ETA SÁB 23-ENE-2027.
//   MIÉRCOLES 30 = DÍA 2, en tu escritorio, cita de 25 min DESPUÉS DE DESAYUNAR:
//   10 min de Anki TS (solo repaso) → me lees la entity (nombres → cuerpo → crear(4, 250),
//   por voz si quieres) → andamio por tandas con tsc tras cada una (pídemelo por chat).
//   Bloques de 25 min; al primer «???», paras y me dices la línea. La predicción del
//   domingo no se toca. Come a tiempo. Mañana el reminder te dice lo mismo.
// ═══ REIMU (Dic 27, dom ~18:00 — RETOMO SUAVE desde la laptop, en casa de tu papá) ═══
// Hoy cuenta, aunque sientas que no hiciste nada: escribiste la predicción de tsc de
// B.1 con número y razón (está bajo la corrección del Dic 24, en B.1). NO la toques
// ni la reescribas: la responde el tsc el día que edites. Sin código: order-api sigue
// en 8270746. DRIFT_BASE 87 y ETA MIÉ 20-ENE-2027 SIN cambio.
//   DÍA 2 = LUN 28 en casa (día de ventanas: panes de jamón) o MAR 29: paso 1 = la entity
//   (order.entity.ts: id, item, cliente) → npx tsc --noEmit → pégame la salida
//   → B.2 → B.5 + C. La parte 2 y D44 se recalendran al cerrar el día 2.
//   Con la cabeza espesa: la entity y paramos — el día cuenta igual.
//   MÉTODO NUEVO (por lo de «leo el código, pero lento»): antes de abrir el editor, 10 min de
//   Anki SOLO repaso del mazo TS. PRIMERO me lees y me explicas tu entity (nombres → cuerpo →
//   seguir crear(4, 250)); si al editar te trabas, pídeme el andamio por chat (llega con huecos,
//   tsc tras cada tanda). Al primer «???», paras y me dices la línea. Tu predicción del tsc se
//   cobra igual.
//   LO PACTADO EL DOMINGO (18:05): CITA DE 25 MIN — antes de todo (compras, masa); si no sale,
//   después de los panes. Sin reglas de conteo: eso lo llevo yo.
// ═══ REIMU (Dic 26, sáb 08:45 — BAJA MÉDICA: migraña todo el viernes + náuseas al despertar. LEELO EL DÍA QUE RETOMES, ANTES DE ABRIR) ═══
// Hoy no hay task ni Anki — descansa, sin culpa. Lo de abajo (Dic 24) sigue valiendo: B.1 cerrada,
// el paso 1 ya está. RE-FECHA: DRIFT_BASE 87, ETA MIÉ 20-ENE-2027.
//   DÍA DE RETOMO (tú apuntas al MARTES 29 en casa; si el cuerpo te da antes — domingo o lunes —
//   avísame y corre ese día) = día 2: empieza por el paso 2 de abajo (order.entity.ts con la
//   predicción de tsc ANTES) y sigue con B.2 → B.5 + C. La parte 2 y D44 se recalendan al cierre
//   del día 2. Come algo suave y toma AGUA antes de pensar en TypeScript.
// ═══ REIMU (Dic 24, jue — Nochebuena, desde tu laptop. Histórico del re-fechado anterior) ═══
// El paso 1 del banner de abajo YA ESTÁ: guardaste la línea y el constructor del VO llama a
// validate (verificado desde la PC: id 0 / -3 / 2.5 / NaN y nombre '' / '   ' truenan; id 5
// 'Ana' pasa; tsc 0; 8 verdes + 1 todo). Commit 8270746. B.1 cerrada — el jueves cuenta.
// RE-FECHA: del 19 al 23 no hubo task (cine con tu papá, limpieza, tu cumpleaños, descanso,
// cine con Michel) y mañana Navidad libre → DRIFT_BASE 86, ETA MAR 19-ENE-2027.
//   SÁBADO 26 = día 2: empieza por el paso 2 de abajo (order.entity.ts con la predicción de
//   tsc ANTES) y sigue con B.2 → B.5 + C. DOMINGO 27 = parte 2. LUNES 28 = D44 (a calibrar).
// Un detalle para el C, no es error: en tu VO asignas primero y validas después; en money.ts
// validas primero y asignas después. El resultado es igual porque el throw descarta el objeto.
// Piénsalo para C.1: ¿cuál de los dos lee mejor como «lo inválido no nace» y por qué?
// ═══════════════════════════════════════════════════════════════════════════════════════════
//
// ═══ REIMU (Dic 18, vie — LIBRE DECIDIDO: día entero en la calle, 31°C, llegaste cansado y dormiste) ═══
// RE-FECHA: el día 2 de la entrada pasa al SÁBADO 19 (VO + entity + B.2 → B.5 + C) y la
// parte 2 al DOMINGO 20. ETA: MIÉ 13-ENE-2027. Las fechas del banner de abajo ya están
// re-escritas a sábado/domingo; lo que no cambió es el orden ni el contenido.
// ═══════════════════════════════════════════════════════════════════════════════════════════
// ═══ REIMU (Dic 17, cierre del día 1 de entrada — migraña) — LEELO EL SÁBADO
// ANTES DE ABRIR EL EDITOR. Hoy cuenta: banner + B.0 escrito + el VO creado
// (order-api, sin commit todavía). Queda: el paso 2 de B.1 y todo B.2 → B.5
// + C. El sábado, en este orden:
//   1. Primera línea de código: en cliente-del-negocio.ts el constructor
//      tiene que LLAMAR a tu validate (hoy no lo llama — mira el bloque bajo
//      el resultado de B.1). Es UNA línea.
//   2. Después order.entity.ts: tres campos nuevos (id, item, cliente) y
//      crear() recibiéndolos. PREDICE los errores de tsc ANTES de correr.
//   3. Recién ahí B.2 → B.5 + C, predicción antes de cada corrida.
// La corrección clave del día es esa: una regla que nadie llama no valida
// nada, y tsc da 0 igual. Anki hoy sin nuevas; tanda completa el sábado.
//
// ═══ REIMU (corrección, Dic 1 — fechas re-fechadas Dic 16, tarde) — CIERRE MÍNIMO: W.0 + W.1 + A.1 cumplidos.
// Regreso oficial: JUEVES 17-dic trabajado (swap: el miércoles 16 lo dormiste —
// día pedido, sin culpa). MODO SUAVE, día 1 de 2 de entrada: Anki 15 min de
// repaso (sin nuevas) + este banner + B.0 + B.1, y el día CUENTA. No sigas:
// después de 15 días sin task, lo prohibido es la task entera. Si sales de casa,
// hazlo ANTES de salir. Del sáb 5 al mar 15 el cuerpo no dio (fiebre 4 días,
// mareos, bajón, migraña, inscripción UAH) — no hubo task ni cobro. Si el mareo
// o la migraña vuelven: paras, el día cuenta igual y me avisas.
// Día 2 = SÁBADO 19 (VO + entity + B.2 → B.5 + C + tanda completa; el vie 18 fue libre decidido); la parte 2 pasa al DOMINGO 20.
// Lee los 3 bloques de abajo ANTES de abrir el editor:
// el del W.1 (React pinta undefined como nada) es el que importa. Salió con
// fog y migraña. Eso vale más que cuando sale fácil.
//
// ═══════════ WARM-UP (2 puntos) ═══════════
//
// 0. COBRO DE C.1. El viernes escribiste «ni idea» ante «¿qué ganaste
//    invirtiendo la dependencia del service?». Hoy tienes los números.
//    Corre en order-api:
//      git show 1f6c0ec:src/orders/orders.service.spec.ts | grep -c mockImplementation
//      git show dbe4a55:src/orders/orders.service.spec.ts | grep -c mockImplementation
//      git diff --stat 1f6c0ec dbe4a55 -- src/orders/orders.service.spec.ts
//    (a) Con esos tres resultados, responde la pregunta de entrevista en
//        DOS líneas, con los números adentro. (Invertir la dependencia =
//        el service pide una interfaz TUYA en vez del Repository de
//        TypeORM.)
//          R.P.: Antes fingía TypeORM, ahora finge interface, y realmente nada, ya que no se enteran, solo habría que modificar el repositorio y ya no? De 3 mockImplementations pasó a 0.
//          (dictado por chat, 1-dic — pegado verbatim por Reimu; el «3 → 0» lo agregó Gabriel en vivo. Falta el stat del diff: 1 archivo, +54/−107 líneas, 154 → 101 — verificado por Reimu en order-api.)
//          ── REIMU (corrección, Dic 1): correcta, y llegó en 3 rondas con fog.
//          Lo que te faltaba no era la idea, era DÓNDE mirar: los nombres del
//          fako. Jueves: find/findOneBy/save/remove (TypeORM). Lunes:
//          buscarPorId/guardar/buscarTodos/eliminar (tu interface). Esa lista
//          ES la evidencia. Precisión de entrevista: no se MODIFICA el
//          repositorio, se escribe OTRO adapter que implemente la misma
//          interface y se cambia la línea del module que ata el token a la clase.
//          Stat del diff: 1 archivo, +54/−107 (154 → 101 líneas).
//
// 1. TU PANTALLA HOY. order-frontend/src/Pedidos.tsx, líneas 5-12: el
//    tipo ApiOrder espera id, item, cantidad y cliente. Línea 38:
//    order.cliente?.nomCompleto ?? "Cliente sin nombre".
//    (a) Hoy GET /orders no manda ni cliente ni item. Solo con el código
//        (sin botar nada): ¿qué texto lleva cada fila de /pedidos en el
//        nombre y en el pedido? ¿Y qué imprime `cantidad` si la API
//        manda {value: 2} donde el tipo dice number?
//          R.P.: 1) Devuelve "Cliente sin Nombre" cómo default.
//          2) undefined si no me equivoco, aunque debería explotar.
//          3)  NaN, no? Porque se le está pasando cómo objeto.
//          (dictado por chat, 1-dic — pegado verbatim por Reimu; la predicción del 3 se cobra en la pantalla el dom 20-dic)
//          ── REIMU (corrección, Dic 1): 1 y 2 bien; el «debería explotar» no.
//          Corrido con TU Pedido.tsx en jsdom: item undefined pinta
//          `<li>Cliente sin nombre quiere 2 unidades de !</li>` — React a
//          undefined lo pinta como nada, el hueco queda vacío. El tipo ApiOrder
//          dice `item: string`, pero el JSON que llega no lee tipos.
//          El 3 (NaN) queda como tu predicción, tal cual. Se cobra el domingo 20
//          en la pantalla: no la edits después de verla, la predicción es el dato.
//
// ═══════════ PARTE A — TU CÓDIGO DE HACE UN MES (corto) ═══════════
//
// A.1 El D36 (28-oct) ya cargaste una relación en un find(). Corre:
//       git show 5e6608b -- src/orders/orders.service.ts
//     (a) ¿Qué opción le pasaste al find() para que el cliente llegara
//        dentro del pedido? Cópiala exacta. La necesitas en B.2(b).
//          R.P.: La de relación "return this.ordersRepository.find({ relations: { cliente: true } })"
//          ── REIMU (corrección, Dic 1): exacta. Es la línea 16 del commit
//          5e6608b (con `;`). Es la que B.2(b) te va a pedir.
//
// ═══════════ PARTE B — DOMINIO → ADAPTER → SERVICE → EN VIVO ═══════════
//
// B.0 LA DECISIÓN (antes de teclear). El agregado necesita saber QUIÉN
//     pide. Dos caminos válidos: (1) guardar solo el id del cliente;
//     (2) guardar id + nomCompleto. Mira Pedidos.tsx línea 38 otra vez.
//     (a) ¿Cuál eliges y por qué? UNA línea con la razón.
//          R.P.: Prefiero la 2, porque si elijo solo ID, solo se pintaría en pantalla el ID, mientras que con nomCompleto, se pinta el nombre del pedido.
//          ── REIMU (corrección, Dic 17): la elección vale y el motivo ya es el de la línea
//          38: la pantalla lee el nombre desde el pedido. Dos precisiones: es el nombre
//          del CLIENTE del pedido, y nada más. Lo de si el camino 1 pintaría el id es
//          tu predicción de (b): queda escrita, sin confirmar ni negar.
//     (b) PREDICE qué verá /pedidos en la columna del cliente con CADA
//        camino (dos líneas).
//          R.P.: En 1) Solo se vería ID, el 2) nomCompleto o ID + nomCompleto en cada pedido.
//          ── REIMU (corrección, Dic 17): dos caminos en una sola línea; la forma era una
//          línea por camino. Vale igual: es TU predicción y se queda tal cual — no la
//          toques después de ver la pantalla. El sábado se cobra en /pedidos de verdad.
//
// B.1 EL DOMINIO. domain/entities/order.entity.ts: OrderDelNegocio gana
//     id, item y cliente (según tu B.0). REGLA DDD de la casa: cero
//     imports de Nest o TypeORM — TS pelado. Molde para el cliente del
//     pedido: tus Value Objects (cantidad-del-negocio.ts, money.ts) —
//     constructor que rechaza lo inválido (id no positivo, nombre
//     vacío, item vacío). Cómo recibir los datos en crear() (posiciones
//     u objeto) es decisión tuya. Y agregarItem (líneas 28-34) usa el
//     constructor viejo: actualízalo o retíralo con una línea de razón —
//     nada de código muerto. Corre: npx tsc --noEmit
//     PREDICCIÓN antes de correr: ¿cuántos errores y en qué archivos?
//          R.P. (predicción): No entiendo la pregunta. Pero si tengo que decir algo, creo que sería 4 errores mínimo, por cosas no implementadas.
//          ── REIMU (corrección, Dic 17): «no entiendo la pregunta» fue honesto, y la
//          pregunta venía en un párrafo demasiado denso — calibración mía, no tuya.
//          Pelada: si cambias los argumentos de crear(), dejan de compilar todos los que
//          siguen llamándolo con los argumentos viejos. La pregunta es solo quiénes son
//          y cuántos. «4 mínimo, por cosas no implementadas» no es eso: no falta código,
//          cambian firmas. La predicción se escribe el sábado, ANTES de tocar la entity.
//          R.P. (resultado — cuántos, qué familia de error, qué archivos): ¿? No me salió ningún error.
//          ── REIMU (corrección, Dic 17): el 0 es real y es el dato del día. Cuando lo
//          corriste (12:08) order-api estaba sin tocar: un repo intacto siempre da 0.
//          Después creaste el VO y sigue dando 0 — y ahí está la trampa: escribiste
//          validate con las dos reglas correctas, pero el constructor NUNCA lo llama
//          (líneas 5-8 del archivo). Corrido en vivo: id 0, id -3, id 2.5, NaN, nombre
//          '' y nombre '   ' entran todos. Una regla que nadie llama no valida nada, y
//          tsc no la ve. Fix el sábado: UNA línea. Molde: tu money.ts, línea 5.
//          ── REIMU (Dic 24, jue): HECHO — la línea entró desde la laptop Windows (commit
//          8270746). Corrido en vivo: id 0 / -3 / 2.5 / NaN y nombre '' / '   ' truenan
//          todos, id 5 'Ana' pasa. B.1 cerrada; el jueves cuenta como trabajado.
//          R.P. (predicción — retomo dom 27, dictada por chat; pegada verbatim por Reimu):
//          «En order-domain, orders.service y type-orm.repository cierto? Y deberían
//          ser... más de 3 por lo menos. No?»
//          «No hice nada, no logro concentrarme, pero ya me siento mejor. Y debería ser
//          por argumentos faltantes, 5 llamadas afectadas cierto?»
//          ── REIMU (Dic 27): queda escrita tal cual: 5 llamadas, argumentos faltantes.
//          No te la confirmo ni te la corrijo — la responde el tsc el día que edites
//          la entity, y se cobra contra lo que salga (el conteo exacto de llamadas se
//          escribe acá después de esa corrida). Los archivos que nombraste existen y
//          llaman a crear( — con andamio de conteo mío (el buscador, «cuenta llamadas,
//          no archivos, solo order-api»); el número lo pusiste tú. La misma pregunta
//          del Dic 17 te dio «no entiendo la pregunta». Día de retomo suave: sin código,
//          el día cuenta. DRIFT 87 / ETA 20-ene sin cambio.
//
// B.2 EL ADAPTER. typeorm-orders.repository.ts. Tres cosas:
//     (a) guardar (líneas 24-29): guarda el pedido COMPLETO — item,
//         cantidad, precio y el cliente. OJO: fila.cliente es de tipo
//         Clientes (TypeORM) y lo que trae tu pedido es de tu dominio:
//         tsc te lo va a decir. Para la relación no cargues al cliente
//         de la DB: asígnale a fila.cliente un Clientes con SOLO el id.
//     (b) buscarPorId (línea 16) y buscarTodos (línea 21): devuelven el
//         pedido completo (id, item, cliente). PREDICE: si los dejas
//         como están y solo cambias la llamada a crear(), ¿qué pasa con
//         GET /orders? Corre el server y lee el error del log.
//          R.P. (predicción):
//          R.P. (resultado — código HTTP + la línea del log):
//     (c) PREDICE: si guardar NO manda el cliente, ¿qué responde el
//        POST: 500 o 201? Pruébalo UNA vez (sin el cliente) y mira la
//        tabla: sqlite3 order-data.sqlite 'select id, clienteId from
//        "order" order by id desc limit 1;' Si salió una fila huérfana
//        (clienteId vacío), bórrala: sqlite3 order-data.sqlite 'delete
//        from "order" where id = <esa>;'. Después devuelve el cliente
//        a guardar.
//          R.P. (predicción + resultado — código HTTP y la fila):
//
// B.3 EL SERVICE. orders.service.ts líneas 21-34 ya resuelven al cliente
//     (existente o nuevo). Líneas 35-38 arman el pedido con solo
//     cantidad y precio. Haz que el pedido nazca completo: item, cantidad,
//     precioUnitarioCentavos y el cliente de TU dominio, construido a
//     partir del Clientes que ya tienes en la mano — en las DOS ramas.
//     npx tsc --noEmit → 0. No cambies el contrato del service (create
//     sigue devolviendo Promise<void>).
//          R.P.:
//
// B.4 EN VIVO. Bota el server (puerto de TU .env) y corre, pegando la
//     salida cruda de cada una:
//       curl -s -w '\nHTTP %{http_code}\n' -H "x-api-key: <tu key>" -H 'Content-Type: application/json' -d '{"cliente":{"id":5,"nomCompleto":"X"},"item":"Dango","cantidad":4,"precioUnitarioCentavos":125}' http://localhost:<puerto>/orders
//     (a) Ese POST → ¿201? (el 500 del jueves murió).
//     (b) Otro POST con {"cliente":{"nomCompleto":"Yuyuko Saigyouji"},"item":"Sake","cantidad":2,"precioUnitarioCentavos":300} → ¿201? ¿qué id de cliente nuevo se creó?
//     (c) POST con "id":999 → ¿qué código y qué mensaje?
//     (d) POST con "item":"" → ¿qué código y QUIÉN lo rechazó (el DTO o
//         tu dominio)? Pista: el mensaje.
//     (e) GET /orders → ¿cuántos? Pega UNO de los nuevos y el de id 2.
//     (f) GET /orders/<id del primer POST> → pega la salida.
//          R.P.:
//
// B.5 EL SPEC. Los dos tests que llaman a OrderDelNegocio.crear(6, 250)
//     (líneas 68 y 81) quedaron rojos con la firma nueva. Ajustálalos y
//     en el test de create (líneas 56-60) agrega dos aserciones: el
//     objeto que recibió guardar tiene tu item y el id del cliente 5.
//       npx vitest run src/orders/orders.service.spec.ts
//     (a) Pega la línea «Tests». Queda 1 it.todo («id 1, id 2»): déjalo.
//          R.P.:
//
// ═══════════ PARTE C — cierre conceptual ═══════════
//
// C.1 En B.4(d) te respondió 400. ¿Quién rechazó el item vacío: el DTO
//     o tu dominio? Y entonces: ¿para qué sirve el invariante que
//     escribiste en el dominio si el DTO ya frena? Dos líneas.
//          R.P.:
//
// C.2 En B.2(c) viste qué hizo tu tabla con un pedido sin cliente. Tu
//     dominio lo rechazó — pero recién al LEER. ¿Dónde tenía que frenar
//     antes, y quién es el responsable: la tabla, el adapter o el
//     dominio? Dos líneas.
//          R.P.:
//
// C.3 Las 212 filas viejas salieron con total 0 (B.4e): la API dice
//     «pagó 0» por pedidos que en realidad no saben cuánto pagaron. Se
//     decide en D44. Escribe en UNA línea la pregunta que le harías a
//     Santiago sobre esto.
//          R.P.:
//
// C.4 Veredicto del registro concreto (2ª vez): ¿cada paso tenía un
//     comando, un archivo y un número? ¿Qué sobró o qué faltó? UNA línea.
//          R.P.:
//
// ═══════════ CIERRE ═══════════
// - tsc 0 en order-api (npx tsc --noEmit) y vitest 8 verdes + 1 todo.
// - NO toques hoy order-frontend: su test del dominio
//   (order-domain.test.ts, 3 tests) queda ROJO con la firma nueva de
//   crear() — es el primer paso de la parte 2 (dom).
// - Commit: order-api (dominio + adapter + service + spec) + esta task.
// - Anki: tanda + batsu. Japonés: lo que te dejaste.
//
// NOTA de Reimu: hoy el aggregate deja de ser una bolsa con dos números.
// Lo que vas a sentir: tsc te grita en 5 lugares a la vez. Son 5 llamadas
// a la MISMA función que cambió de firma — UNA cosa, no cinco. Error
// nuevo = avanzaste (ya lo sabes: el jueves deshiciste un acierto por
// miedo al segundo error). Si te pierdes: dime la línea del error, no
// «está roto».
//
// FOOTER: sin lectura externa hoy — A.1 es TU commit 5e6608b. Anclas
// verificadas el 30-nov contra order-api dbe4a55: service 21-34
// (cliente), 35-38 (crear), 42 (guardar); adapter 16 (findOneBy), 18 y
// 22 (crear), 21 (find), 24-29 (guardar); dominio 5-7 (campos), 9-16
// (constructor), 18-26 (crear), 28-34 (agregarItem); spec 68 y 81
// (crear), 56-60 (aserciones de create); Pedidos.tsx 5-12 y 38-40. DB
// (copia, lectura): 212 pedidos, 11 clientes, precio NULL ×212, item y
// clienteId llenos ×212 — y la columna clienteId es NULLABLE en la
// tabla. Smoke del 30-nov en COPIA del repo (el tuyo intacto): dominio
// solo → tsc 5 errores TS2554 (spec 68/81, service 37, adapter 18/22);
// adapter+service+spec → tsc 0, 8 verdes + 1 todo; en vivo: POST 201 ×2
// (cliente 5 y cliente nuevo 12), id 999 → 404, item "" → 400, GET 214
// con id/item/cliente, fila vieja con precio null y total 0; sin
// relations → GET 500; guardar sin cliente → 201 con fila huérfana.
