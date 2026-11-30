// ═══════════════════════════════════════════════════════════════
// TASK D42 — VIE 27-NOV · Fase 4 día 4 — EL SPEC VUELVE A VERDE (SUAVE)
// ESTADO: CERRADA — arrancó vie 27-nov, cerró lun 30-nov 07:35 (16.5/20,
// Sesión 56). Repos al cierre: order-api dbe4a55 (el spec, push OK);
// ts-inventory: el commit de este cierre (1127 + task 1201). Deck 205
// + 4 cartas d42. Desglose: bloques REIMU del 30-nov + progress.md Sesión 56.
//
// Contexto: ayer el service dejó de hablar con TypeORM y pasó a pedir
// TU interface. El código compila (tsc 0) y el server arranca. Lo que
// quedó atrás fue el spec: 8 tests rojos + 2 en todo. Hoy lo devuelves
// a verde. Es la task más corta de la fase: un solo archivo,
// src/orders/orders.service.spec.ts. El dominio y el adapter no se tocan.
// Pasos cortos, uno por ronda, con la salida pegada después de cada uno.
//
// ═══════ REIMU (corrección, Nov 30 — cierre D42) ═══════
// LEER MAÑANA ANTES DEL WARM-UP del D43 (parte 1). 16 bloques. D42 cerrada:
// 16.5/20 — la task más limpia de la fase hasta ahora (8 verdes, predicción
// exacta en B.1, C.1 de nueva cuenta floja). Lo que importa: (1) C.1 — tu
// diff ES la respuesta de entrevista; se cobra mañana. (2) C.2 — el fake
// devuelve null y tu adapter real lanza Error: test verde, camino muerto.
// (3) A.1(b) fue falla MÍA de enunciado (la página no tiene el ejemplo que
// cité) — no te cobré el ítem. Dato sin cobro: 2 specs de controllers
// llevan rojos desde el D27 (estilo Jest). D43 en 2 partes: mañana lo
// grande, el miércoles lo que quede rojo afuera del API.
//
// ═══════════ WARM-UP (2 puntos) ═══════════
//
// 0. COBRO LLM. Ayer escribiste: "casi todo lo hice con LLMs [...] lo
//     logré, no sé cómo". Hoy sí. Abre order-api/src/orders/
//     orders.service.ts y responde con TUS palabras, archivo abierto,
//     sin mirar el chat de ayer:
//     (a) create, líneas 35 a 42. Ahí nace un solo objeto, `order`, a
//         partir de OrderDelNegocio.crear(...). ¿Por qué guardar()
//         recibe ese y no una entity hecha con new Order()?
//           R.P.: Porque guardar es un método del repositorio que se creó en el interface. El service le habla en idioma dominio.
//          ── REIMU (corrección, Nov 30): la segunda mitad ES la respuesta, y con tus palabras: el service le
//          habla en idioma dominio. Cobro LLM del jueves: saldado. Lo que falta es
//          nombrar lo OTRO: `new Order()` es una entity de TypeORM (infraestructura)
//          y tu interfaz dice guardar(order: OrderDelNegocio) — tsc no te dejaría
//          (TS2345). Línea de entrevista: «el service solo conoce el dominio; la
//          entity vive dentro del adapter, que es el único que traduce».
//     (b) create dice Promise<void>. ¿Qué significa eso y por qué no
//         puede devolver el pedido guardado?
//           R.P.: Es un promise diciendole que es una operación async la cual se puede completar sin valor alguno. El pedido ya guardado tiene id, y OrderDelNegocio no tiene id.
//          ── REIMU (corrección, Nov 30): completo, las dos mitades: void = termina sin devolver nada, y no puede
//          devolver el pedido porque el guardado YA tiene id y OrderDelNegocio no
//          sabe qué es un id. Eso último que escribiste es exactamente la task del
//          D43: el agregado aprende a tener id. Saldado.
//     (c) La C.1 de ayer quedó en "order.entity y ya". Si mañana la DB
//         entera cambia (de SQLite a Postgres, por ejemplo), ¿qué
//         archivos TUYOS se tocan y cuáles quedan sin tocar?
//           R.P.: app.module.ts y el repository, se quedan sin tocar orders.repositoy, OrderDelNegocio, los VOs, orders.service, el controller y los DTOs.
//          ── REIMU (corrección, Nov 30): bien — y hoy tienes la prueba en el archivo: cambiaste el service de
//          idioma el jueves y lo único que enrojeció fue el spec; dominio, Value
//          Objects y controller ni se enteraron. Precisión de nombres para la
//          entrevista: lo que se toca es el ADAPTER (typeorm-orders.repository.ts)
//          y la entity (entities/order.entity.ts); la interface
//          (domain/repositories/orders.repository.ts) NO se toca. Por eso se llama
//          puerto: el barco cambia, el muelle no.
//
// 1. EL SPEC HOY. Sin tocar nada, corre:
//       npx vitest run src/orders/orders.service.spec.ts
//     (a) PREDICE antes de correr: ¿cuántos tests pasan?
//           R.P. (predicción): 0 o 1 máximo
//          ── REIMU (corrección, Nov 30): resultado real: 0 de 8 — hasta el should be defined cayó, porque el
//          Test Module no compila si falta un provider. «0 o 1 máximo» cubre el
//          resultado pero no es una predicción: es una apuesta con dos números.
//          La próxima vez, UN número y la razón. La razón era «si el módulo no
//          compila, nada corre» — y con esa hubieras clavado el 0.
//     (b) Corre. Copia la línea del error que empieza por "Nest can't
//         resolve". ¿Qué argumento no encuentra?
//           R.P. (resultado): Error: Nest can't resolve dependencies of the OrdersService (?, ClientesRepository). Please make sure that the argument "OrdersRepository" at index [0] is available in the RootTestModule module.
//          ── REIMU (corrección, Nov 30): copiado exacto. Lo que importa de esa línea: «argument "OrdersRepository"
//          at index [0]» — el service pide un token con ese nombre y el Test Module
//          no tiene NADA que se llame así. Ese es todo el error. En vivo, la misma
//          línea es tu pantalla blanca del jueves.
//     (c) Mira orders.module.ts línea 14, y orders.service.spec.ts
//         líneas 21 a 29. ¿Qué le ofrece el module al service que el
//         Test Module NO le ofrece? UNA línea.
//            R.P.: El ORM.
//          ── REIMU (corrección, Nov 30): media respuesta. Lo que el module ofrece no es «el ORM»: es un provider
//          con el TOKEN "OrdersRepository" (orders.module.ts línea 14: provide
//          "OrdersRepository", useClass OrdersORM). El Test Module ofrecía
//          getRepositoryToken(Order) — OTRO nombre. El error no habla de clases,
//          habla de NOMBRES: el token que pide el service no está en la lista. Esa
//          idea la usas en B.0 al escribir provide.
//
// ═══════════ PARTE A — LECTURA CORTA ═══════════
//
// A.1 https://docs.nestjs.com/fundamentals/custom-providers — ayer
//     leíste hasta useClass. Hoy solo la parte de useValue.
//     (a) En { provide: X, useValue: Y }: ¿qué es Y, una clase que Nest
//         instancia o un objeto que ya existe? UNA línea.
//           R.P.: Provider es un objeto de configuración completo, useValue entrega un valor estático o ya instanciado.
//          ── REIMU (corrección, Nov 30): la mitad que importa está: useValue entrega un valor que YA existe y
//          Nest no instancia nada. «Objeto de configuración completo» no dice nada:
//          un provider es el par { provide, useValue } — un nombre y lo que se
//          entrega con ese nombre. Respuesta corta: Y es un objeto que ya existe.
//          Lo escribiste tú en B.0: la línea 32 de tu spec.
//     (b) https://docs.nestjs.com/fundamentals/testing — baja hasta
//         "Unit testing" y lee solo el primer ejemplo. ¿Qué ponen en
//         provide y qué en useValue?
//           R.P.: No encuentro lo que quieres que vea. Hice CTRL+F y me mandó al Auto Mocking.
//          ── REIMU (corrección, Nov 30): tu reclamo es VÁLIDO y la falla es de mi enunciado. Lo verifiqué hoy: el
//          primer ejemplo de «Unit testing» instancia a mano (catsService = new
//          CatsService() + vi.spyOn) — sin provide ni useValue. Tu CTRL+F saltó al
//          primer useValue de la página, que vive en «End-to-end testing». No te
//          cobro el ítem. Lo que la pregunta buscaba está en tu spec, línea 32:
//          provide = el token, useValue = el fake. Lección mía: contar palabras en
//          una página no es verificar un ejemplo.
//
// ═══════════ PARTE B — TU SPEC (un solo archivo) ═══════════
//
// B.0 EL TOKEN. orders.service.spec.ts, línea 24: el Test Module ofrece
//     getRepositoryToken(Order). El service ya no pide eso. Cambia SOLO
//     esa línea por:
//       { provide: "OrdersRepository", useValue: repo },
//     (el string EXACTO de tu @Inject). PREDICCIÓN antes de correr:
//     ¿cuántos tests pasan ahora? Corre y mira también el error nuevo.
//           R.P. (predicción): Creo que ahora sí 1 o 2, pero no estoy seguro.
//           R.P. (resultado — cuántos pasan + primera línea del error): Pasó solo 1, la mayoría son de "is not a function", los otros son not implemented o errores de Assertion.
//          ── REIMU (corrección, Nov 30): resultado bien leído: 1 verde, y el error nuevo es «buscarTodos is not a
//          function» — el Test Module ya compila, el service llama a TU interfaz y
//          el fake viejo no tiene esos métodos. La predicción «1 o 2, no estoy
//          seguro»: otra apuesta doble. Pista para la próxima: antes de predecir,
//          cuenta qué tests tocan `repo.`; si son todos, el único que puede pasar
//          es el que no toca nada (should be defined). Es aritmética, no coraje.
//
// B.1 EL MOCK CAMBIA DE IDIOMA. El objeto `repo` (líneas 14 a 20) tiene
//     find, findOneBy, save, create, remove: el idioma de TypeORM. Haz
//     DOS objetos, cada uno con su token:
//     - `ordersRepo`: los 4 métodos de TU interface (buscarPorId,
//       guardar, buscarTodos, eliminar), vi.fn() cada uno. Entra con el
//       string "OrdersRepository".
//     - `clientesRepo`: findOneBy y save. Entra con
//       getRepositoryToken(Clientes).
//     PREDICCIÓN: ¿cuántos pasan? Corre. Los tests viejos todavía usan
//     `repo.`: lee el error nuevo.
//           R.P. (predicción): Debería seguir siendo solo 1 que pase.
//           R.P. (resultado): Exacto, con error de "Cannot read properties of undefined".
//          ── REIMU (corrección, Nov 30): predicción EXACTA y error leído con precisión. «Cannot read properties
//          of undefined» = los tests viejos siguen escribiendo repo.find y `repo`
//          ya no es nadie: el objeto viejo dejó de existir cuando armaste los dos
//          nuevos. Ese es el paso que separa al que predice del que apuesta: dijiste
//          UN número y el porqué. Así.
//
// B.2 LOS TESTS, UNO POR RONDA. Cada test queda en dos o tres líneas.
//     Molde:
//       ordersRepo.buscarTodos.mockResolvedValueOnce([]);
//     Reescribe en este orden y corre después de cada uno:
//     (a) findAll: buscarTodos devuelve [] → findAll() devuelve 0.
//     (b) findOne existente: buscarPorId devuelve
//         OrderDelNegocio.crear(6, 250) → findOne(1) devuelve ese objeto.
//     (c) findOne inexistente: buscarPorId devuelve null → findOne(67)
//         lanza NotFoundException.
//     (d) remove: buscarPorId devuelve un pedido → remove(1) resuelve el
//         mensaje, y eliminar fue llamada con 1.
//     (e) remove inexistente: buscarPorId devuelve null → lanza, y
//         eliminar NO fue llamada.
//     (f) update: update(1, { cantidad: 5 }) lanza
//         NotImplementedException (vive en @nestjs/common, al lado de
//         NotFoundException).
//     (g) create: reemplaza el segundo it.todo. clientesRepo.findOneBy
//         devuelve un cliente → tras create(...), guardar fue llamada
//         1 vez, con un objeto cuyo precioUnitarioCentavos es 250 y cuyo
//         cantidad.value es 6.
//           R.P. (cuáles te salieron a la primera y cuáles no): Como siempre, los que usa mocks me cuestan, me tomó 2 hasta 5 intentos para los de mocks, pero todo listo.
//          ── REIMU (corrección, Nov 30): los 7 están bien y se nota que son tuyos: en (g) no usaste el molde
//          (toHaveBeenCalledWith) y sacaste el valor directo de
//          ordersRepo.guardar.mock.calls[0][0] — válido y hasta más explícito. Un
//          detalle fino: (c) y (e) comparan el MENSAJE exacto con
//          toThrow(new NotFoundException("...")) — pasa porque copiaste tu propio
//          texto del service, pero casa el test con las palabras: si mañana cambias
//          «Baka!», dos tests enrojecen sin que nada esté roto. Y «2 a 5 intentos»
//          con mocks es tu borde conocido — hoy salió igual. Eso se mide.
//
// B.3 LA SALIDA. Corre npx vitest run (todo el proyecto). Pega la línea
//     "Tests ...". Después: wc -l src/orders/orders.service.spec.ts.
//           R.P.: 102 lineas, Tests  8 passed | 1 todo (9)
//          ── REIMU (corrección, Nov 30): la línea de Tests es exacta. Dos datos que el reporte se comió: (1)
//          `wc -l` dice 101, no 102 — en un reporte de cierre el número se copia de
//          la terminal, no se recuerda. (2) El run completo dice `Test Files 2
//          failed | 1 passed`: app.controller.spec.ts y orders.controller.spec.ts
//          están rojas DESDE el D27 — son estilo Jest (no importan describe de
//          vitest: «describe is not defined»). No las rompiste tú, pero un «2
//          failed» se reporta aunque no te hayan pedido esa línea. Deuda anotada
//          para una task de migración.
//
// ═══════════ PARTE C — cierre conceptual ═══════════
//
// C.1 Interview line: "¿Qué ganaste invirtiendo la dependencia del
//     service?" Respóndela con TU evidencia de hoy: el mock viejo (5
//     funciones con nombres de TypeORM, getRepositoryToken, arrays que
//     mutabas a mano) contra el nuevo (4 funciones tuyas, objeto plano).
//     Dos líneas.
//           R.P.: No entiendo la pregunta. Siento que el mocking fué un poquito más fácil? Si es eso a lo que te refieres... Pero ni idea.
//          ── REIMU (corrección, Nov 30): «el mocking fue un poquito más fácil» ES el principio de la respuesta, y
//          la evidencia está en tu propio diff: el fake viejo tenía 5 funciones con
//          nombres de TypeORM (find, findOneBy, save, create, remove) y un
//          mockImplementation que mutaba un array a mano; el nuevo son 4 vi.fn()
//          con TUS nombres en un objeto plano. Traducción de la pregunta («invertir
//          la dependencia» = el service pide una interfaz tuya en vez de TypeORM):
//          ganaste que el service se prueba sin TypeORM y que cambiar de ORM no lo
//          toque. Esa es la línea. Se cobra en el warm-up del D43.
//
// C.2 El camino que el adapter real nunca recorre. Tu test (c) pasa
//     porque el fake devuelve null. Pero tu OrdersORM.buscarPorId real
//     lanza un throw (typeorm-orders.repository.ts línea 17). ¿Qué
//     prueba ese test y qué NO prueba? Dos líneas.
//           R.P.: Prueba que no salga un dato falso en la DB (un ID que no existe), pero no se prueba el mensaje/throw.
//          ── REIMU (corrección, Nov 30): la segunda mitad sí; la primera está cruzada. El test (c) no toca ninguna
//          DB: el fake es un objeto en memoria. Lo que PRUEBA es el service cuando
//          el puerto devuelve null → lanza NotFoundException. Lo que NO prueba es
//          el adapter real — y ahí está el problema: tu OrdersORM.buscarPorId (línea
//          17) NUNCA devuelve null, lanza Error → en vivo GET /orders/9999 da 500,
//          no 404. Tu interfaz promete null; el adapter no cumple. Test verde,
//          camino muerto. Ese desacuerdo es material del D43: se llama alinear el
//          contrato.
//
// C.3 Ayer tu B.3(b) quedó corto. GET /orders responde 212 pedidos así:
//     {cantidad: {value: 2}, precioUnitarioCentavos: null, total: {value: 0}}
//     Tu DB dice "no sé cuánto pagaron" y tu API dice "total 0". ¿En qué
//     línea se pierde el "no sé"? (Pista: adapter línea 18, y qué da
//     null * 2 en JavaScript.) Dos líneas.
//           R.P.:  No sé a que te refieres. el null * 2 es 0... Ah, ya te entendí, el problema es la multilicación del constructor, entonces new Money recibe 0 y pasa la validación sin rechistar.
//          ── REIMU (corrección, Nov 30): llegado, y con la pista. La cadena completa: adapter línea 18 →
//          crear(fila.cantidad, fila.precio) con precio null → el constructor hace
//          new Money(precio * cantidad.value) → null * 2 es 0 → Money(0) pasa. El
//          «no sé» se convierte en «0» ANTES de que el invariante lo vea. Dónde se
//          arregla: en el borde (adapter, o un tipo de dominio que sepa decir
//          «precio desconocido») — nunca con un default inventado. Va al D43/D44.
//
// C.4 Veredicto: ¿hoy fue suave de verdad? UNA línea, sí o no, y qué
//     sobró o qué faltó.
//           R.P.: Sí, súper smooth, me gustó esta task bastante, más así porfa :pray:
//          ── REIMU (corrección, Nov 30): veredicto aceptado: suave de verdad, y el registro concreto funcionó
//          (C.4 te lo preguntó a propósito). Nota 16.5/20. El D43 NO es suave (el
//          agregado crece y arrastra adapter + service + spec) — por eso viene
//          PARTIDO en 2: cada parte cabe en una sesión. «Más así» = así: una idea
//          por día.
//
// ═══════════ CIERRE ═══════════
// - vitest: 8 verdes. Queda 1 it.todo ("id 1, id 2"): no tiene sentido
//   mientras create devuelva void. Déjalo.
// - tsc 0 en order-api (npx tsc --noEmit).
// - Commit: order-api (solo el spec) + esta task.
// - Anki: tanda + batsu.
// - japonés: la mitad que te dejaste para hoy. Si prefieres japonés
//   primero, hazlo así: la task espera.
//
// NOTA de Reimu: de las pocas veces que un refactor te regala algo.
// Los tests de hoy salen más cortos que los del D27 porque el service
// ya no sabe que TypeORM existe. Por eso se invierte. El D43 vuelve a
// lo grande: el agregado aprende a tener item, cliente e id, guardar
// guarda completo y se decide el contrato null-o-throw.
//
// FOOTER de links: A.1 = docs.nestjs.com/fundamentals/custom-providers
// y docs.nestjs.com/fundamentals/testing (VERIFICADAS vivas el 26-nov:
// HTTP 200; useValue ×8; "Unit testing" ×2).
// Anclas de TU repo verificadas el 26-nov: orders.service.ts líneas 20
// (Promise<void>), 35-42 (crear + guardar), 45-55 (findAll/findOne),
// 57-60 (update 501), 62-66 (remove); orders.module.ts línea 14 (token
// string); spec líneas 14-20 (repo viejo) y 21-29 (Test Module); vitest
// al cierre del 26 = 8 fallidos + 2 todo; smoke del spec nuevo dentro
// de tu repo: 8/8 verdes, tsc 0, archivos temporales borrados.
