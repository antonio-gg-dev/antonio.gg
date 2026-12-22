---
title: Frontend Testing Boundaries
command: ['blog open frontend-testing-boundaries.md']
author: Antonio
tags: [testing, frontend, arquitectura]
description: Las fricciones al testear indican qué parte de nuestro sistema funciona y cuál no. Así reparto los tests de
  un frontend en Vue entre aceptación, unitarios, integración, componentes y regresión visual, de fuera a dentro y con
  una frontera clara para cada uno.
created_at: 2026-12-21
cover_url: /images/blog/2026-12-21-frontend-testing-boundaries.png
cover_alt: Imagen de portada del artículo "Frontend Testing Boundaries" muestra dos muñecos de pruebas de choque
  etiquetados como tests frente a un muro marcado como boundary y, al otro lado, un camión que representa la aplicación,
  con el front-end en la cabina, el dominio al volante, la infraestructura en las ruedas y el back-end en la caja. Una
  nota al pie dice en broma que es una dramatización y que ningún doble de prueba sufrió daños.
---

# {{ frontmatter.title }}

{{ frontmatter.description }}

<img :src="frontmatter.cover_url" :alt="frontmatter.cover_alt">

Este artículo va de cómo testeo el frontend en [CapturaCloud](https://capturacloud.com) y en otros proyectos recientes,
donde uso cinco tipos de tests: aceptación, unitarios, integración, componentes y regresión visual. Cada uno tiene una
responsabilidad distinta: los de aceptación recorren la aplicación entera, los unitarios cubren el dominio y los casos
de uso, y los de integración, componentes y regresión visual se reparten distintas partes de la infraestructura.

Buena parte de este aprendizaje viene de CapturaCloud, el proyecto en el que llevo trabajando casi tres años. Empezó
desde cero, sin código legado, y eso me ha dado un espacio seguro para experimentar y aplicar cambios cuando los veía
necesarios, con sus tensiones y sus beneficios.

Al principio usaba Vitest con jsdom para todo. Mi objetivo era reducir la cantidad de librerías que tenía que aprender
para que me costara menos escribir tests. Sin darme cuenta, esa decisión me obligó a crear un `AppFactory` que añadía
complejidad a futuro y unas debilidades en los tests que en ese momento no supe ver. La primera necesidad apareció con
los componentes: me costaba hacer todas las pruebas que necesitaba y, además, necesitaba ver lo que estaba haciendo.
Como ya usaba Storybook en otros proyectos, CapturaCloud nació con las dos herramientas juntas.

Con el tiempo fueron apareciendo fricciones: una suite cada vez más lenta, tests de aceptación incómodos de escribir y
una aplicación y unos componentes probados en un entorno emulado. Cada una señalaba algo que no funcionaba. Las he ido
analizando, me he quedado con lo que funcionaba y he cambiado lo que no.

## La arquitectura que hay debajo

Las fronteras de los tests salen de las fronteras del código. Mis aplicaciones suelen seguir una arquitectura hexagonal,
también conocida como puertos y adaptadores, la idea que
[propuso Alistair Cockburn](https://alistair.cockburn.us/hexagonal-architecture): el núcleo de la aplicación define
interfaces (puertos) y todo lo que habla con el exterior las implementa (adaptadores). Encima de eso organizamos el
código en tres capas, al estilo de DDD:

- Domain: entidades, value objects y políticas con las reglas del negocio. No sabe nada de Vue, del navegador ni de
  la API.
- Application: los casos de uso, que orquestan el dominio para una acción concreta, como crear una galería o borrar
  una foto.
- Infrastructure: los adaptadores. Los repositorios, tanto los que llaman a la API como los que usan el almacenamiento
  local del navegador, y los componentes de Vue.

Los componentes de Vue los considero infraestructura porque están acoplados a tecnologías ajenas al dominio, como Vue,
HTML o CSS. Son el adaptador visual de la aplicación. Cockburn distingue entre adaptadores primarios (_driving_), los
que ponen en marcha la aplicación, como la interfaz de usuario, y secundarios (_driven_), los que la aplicación usa
para hablar con el exterior, como los repositorios.

Dentro de la interfaz separo los componentes de Vue en dos tipos: páginas y componentes. Una página asocia una ruta con
una serie de casos de uso y de componentes. También guarda el estado: si queremos ver un listado de usuarios, la página
llama al caso de uso que los obtiene, los guarda y se los pasa al componente, y si cambian, actualiza ese estado. Los
componentes son los elementos visuales, y se comunican entre sí y con la página por medio de props y eventos.

Esta separación viene de Storybook. Si un componente usara servicios que se montan con los bindings, normalmente casos
de uso, en sus stories tendría que mockearlos, y eso es justo lo que quiero evitar: tests llenos de mocks. Así
que todo ese cableado vive en las páginas. Las páginas no tienen stories, y por eso nunca les añado HTML ni CSS más allá
de montar otros componentes.

```
src/GalleryManagement/
    Domain/
    Application/
    Infrastructure/
        Components/
        Pages/
        Repositories/
```

Trabajo siempre de fuera a dentro: primero el comportamiento que ve el usuario, después la lógica y la interfaz al
final. Todo el proceso sigue TDD, con el ciclo red, green, refactor, así que los tests aparecen en ese mismo orden y
siempre antes que el código.

Para saber cuántos tests escribir me guío por dos mínimos: los que necesito para desarrollar la tarea y los que hacen
falta para dejar explícitas todas las situaciones que quiero documentadas y cubiertas. El primero es mi suelo, y rara
vez voy mucho más allá del segundo. También me apoyo en la cobertura y en los tests de mutación, pero eso da para otros
artículos.

## Aceptación: empezar por fuera

Lo primero que escribo es un test de aceptación, y con él la página. El objetivo es tener pocos tests grandes, cada uno
recorriendo un flujo completo del usuario: entrar en una sección, filtrar, crear algo y ver el resultado.

Al principio los escribía con Vitest y [Vue Testing
Library](https://testing-library.com/docs/vue-testing-library/intro/), y eran complejos y poco cómodos de hacer. Tenían
dos problemas. Para mockear los servicios de la API tenía que falsear la construcción de la aplicación, volviendo a
registrar los repositorios con un cliente falso, y eso dejaba sin probar los bindings reales, la parte que conecta cada
interfaz con su implementación. Además, todo corría en jsdom. Node, incluso con jsdom, no es un entorno de navegador
realista: jsdom emula el DOM, pero no es un navegador. Probaba una aplicación que no era exactamente la real, en un
entorno que tampoco lo era.

Ahora los ejecuto con [Playwright](https://playwright.dev/), que construye la aplicación y la abre en un navegador real.
Todo el código corre en su entorno final: el router, la inyección de dependencias, los casos de uso, los repositorios,
las páginas y los componentes. Lo único que sustituimos son los servicios externos: interceptamos las peticiones en la
red, devolvemos respuestas preparadas y comprobamos qué se ha pedido, sin tocar la construcción de la aplicación. Así
cada test queda aislado y sus resultados son deterministas. Contra un entorno real, habría que preparar el estado
inicial de ese entorno antes de cada uno. Cada test registra las peticiones que espera y falla si la aplicación hace
alguna que no conoce. Además, la API de Playwright me resulta mucho más intuitiva para emular cómo usa una persona la
aplicación que la de Vue Testing Library con Vitest.

```ts
test('requests the galleries filtered by status', async ({ page }) => {
  const galleries = await mockEndpoint(page, 'GET', '/galleries', {
    json: { data: [fetchGalleryFixture()], meta: {/* ... */} },
  })

  await page.goto('/galleries')
  await page.getByText('Selecciones en espera').click()

  await expect
    .poll(() => galleries.map((request) => new URL(request.url()).search))
    .toContainEqual('?start_at=2024-09-24T21%3A59%3A59.999Z&page=1&status=waiting_selection')
  await expect(page).toHaveURL('/galleries?status=waiting_selection')
})
```

Por doblar la API, estos tests no son end-to-end en sentido estricto. Martin Fowler usa ese nombre para los tests que
[necesitan versiones reales de todos los servicios](https://martinfowler.com/bliki/IntegrationTest.html), backend
incluido. Los llamo de aceptación porque lo que los define es el punto de vista, comprobar que una funcionalidad sirve
al usuario, y no el alcance.

Las páginas no tienen más tests que estos. La asociación con la ruta, las llamadas a los casos de uso y el estado que
guardan quedan cubiertos por los flujos de aceptación. Las combinaciones de las reglas de negocio se cubren con tests
unitarios, no con tests de aceptación.

## Unitarios: el caso de uso y el dominio

Con la página en marcha, bajo al caso de uso y al dominio, siempre con tests unitarios. Se ejecutan con
[Vitest](https://vitest.dev/) en Node sin jsdom, así que no hay DOM ni nada visual.

Los tests unitarios siempre me han funcionado. Lo que fallaba era usar el mismo sistema para todo: con jsdom cargado en
la misma suite, también eran lentos. Sacarlos de jsdom los hizo más rápidos y además evita que el dominio se acople sin
querer a APIs del navegador. Si por error usamos en el dominio algo como `window`, `document` o `localStorage`, el test
falla con un `ReferenceError`, porque en Node sin jsdom esas APIs no existen.

Para mí una unidad no siempre es una clase. A veces un test cubre varias clases juntas, como una política con las
entidades y los value objects que recibe. Lo importante es poder escribir muchos tests pequeños que cubran todos los
casos con facilidad y fijarnos en el detalle de las partes más pequeñas.

```ts
test('should hide watermark notice when download price is zero', () => {
  const gallery = CustomerGallerySummaryFactory.new()
    .withDisableWatermarks(false)
    .withDownloadPaymentStatus(DownloadPaymentStatus.notPaid)
    .make()
  const sessionType = new CustomerSessionTypeSummary(new Money(0, Currency.euro), new Money(0, Currency.euro), [])

  expect(shouldShowWatermarkNotice(gallery, sessionType)).toBe(false)
})
```

Esta política decide si mostrar al cliente un aviso de marca de agua, y combina varias condiciones. Probar cada
combinación aquí cuesta unas pocas líneas. Probarlas recorriendo la aplicación costaría un test de aceptación por caso.
Gracias a los unitarios, los tests de aceptación pueden quedarse en los flujos importantes.

## Integración: los adaptadores

Cuando llego a los adaptadores, escribo tests de integración. Son prácticamente iguales que los unitarios, pero para la
infraestructura no visual: repositorios, transformadores, manejadores de excepciones... También usan Vitest, en este
caso con jsdom.

```ts
test('should delete a photo', async () => {
  const client = vi.fn().mockReturnValue({
    ok: true,
    json: () => ({}),
  })
  const repository = new FetchDeletePhotoRepository(new CapturaCloudClient(client))

  await repository.delete('41ae763a-dd19-4115-8609-fd9eae99ceed')

  expect(client).toHaveBeenNthCalledWith(1, '/photos/41ae763a-dd19-4115-8609-fd9eae99ceed', {
    method: 'DELETE',
  })
})
```

Se diferencian en que un adaptador está acoplado a cosas ajenas a nuestro dominio, como `fetch`, el formato de la API o
las APIs del navegador, y para aislarlo hacemos un uso más comprometido de los dobles de prueba. A veces también hay que
forzar configuraciones concretas del navegador. Todo eso los hace más frágiles que los unitarios.

## La interfaz, al final

Con toda la lógica hecha, empiezo con los componentes. La lógica y la parte visual de cada componente las hago a la vez,
pero se comprueban con dos tipos de test distintos, los dos sobre [Storybook](https://storybook.js.org/).

### Componentes

Los tests de componentes son similares a los unitarios y a los de integración, pero para componentes de Vue. El objetivo
es poder probar su comportamiento en un entorno realista, pero de manera aislada.

Al principio los escribía con Vue Testing Library y Vitest, con la misma API y las mismas simulaciones que el resto de
tests, en jsdom, y además eran lentos. Storybook ya lo usaba para ver los componentes, y incluso probé a cubrirlos solo
con stories, pero entonces los eventos y los comportamientos no visuales quedaban ocultos: nada los comprobaba.

Nunca me había sentido cómodo con la parte de la API de Storybook pensada para testear. Cuando vi que se podía integrar
con Vitest di el paso. Ahora los tests se escriben como funciones `play` dentro de las stories y se ejecutan con
[la integración de Storybook con Vitest](https://storybook.js.org/docs/writing-tests/integrations/vitest-addon), en un
navegador real.

```ts
export const emits_update: StoryObj<typeof BasisPointsInput> = {
  args: {
    modelValue: new BasisPoints(0),
    min: 0,
    'onUpdate:modelValue': fn(),
  },

  play: async ({ args, canvasElement }) => {
    const input = within(canvasElement).getByRole('spinbutton')

    await userEvent.tripleClick(input)
    await userEvent.paste('21.5')

    await expect(args['onUpdate:modelValue']).toHaveBeenLastCalledWith(new BasisPoints(2150))
  },
}
```

Aquí solo comprobamos el comportamiento que no se ve en una imagen: los eventos que emite, cómo reacciona a una
interacción concreta. El estado interno queda fuera, y cada componente responde únicamente de lo suyo. Si un listado
pinta elementos, el comportamiento de cada elemento se prueba en las stories del elemento y no en las del listado.

### Regresión visual

La regresión visual la he tenido desde el principio. Lo único que he cambiado es la herramienta: pasé de
[Chromatic](https://www.chromatic.com/) a [storybook-addon-vis](https://storybook.js.org/addons/storybook-addon-vis)
para que los tests fueran más rápidos y para tener a mano la última referencia de cada componente mientras trabajo en
él. Cada story se captura y se compara píxel a píxel, sin tolerancia, con una imagen de referencia guardada en el
repositorio. Montamos la situación que queremos comprobar y la captura sustituye a las aserciones que solo verificaban
cosas visibles: que un elemento aparece, que cambia un color, que tiene un texto... Antes, buena parte de las líneas de
los tests de componentes eran de ese tipo.

```ts
export const closed: StoryObj<typeof CopyFileNamesDropdown> = {
  args: {
    label: 'Copiar nombres',
    disabled: false,
  },
}

export const open: StoryObj<typeof CopyFileNamesDropdown> = {
  args: {
    label: 'Copiar todos los nombres',
    disabled: false,
  },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Copiar todos los nombres' }))
  },
}
```

Estas dos stories no tienen aserciones; cada una queda cubierta por su captura. Las referencias solo se actualizan con
un comando explícito, así que un cambio visual siempre es una decisión y aparece en la revisión del código.

Este flujo permite aplicar red, green, refactor también a la parte visual. Primero escribimos la story con el estado que
queremos conseguir. Mientras el resultado no coincide con el diseño, estamos en rojo. Escribimos el código mínimo para
que coincida, y eso es el verde. Después limpiamos el componente sin que la captura cambie. Al terminar, la captura de
referencia vigila que ese estado no se rompa.

## Las pegas

Usamos tres herramientas diferentes, Vitest, Storybook y Playwright, cada una con su API y su configuración. Hay que
aprender varias librerías y tener claro cuándo toca cada una.

La regresión visual exige un entorno reproducible: mismo navegador, mismas fuentes, misma zona horaria y mismo idioma,
en local y en la integración continua. Sin eso, los tests fallan por diferencias que no tienen nada que ver con tu
proyecto. Pensaba que conseguirlo me costaría más. Ni siquiera uso un entorno con Docker, que sería la forma de tenerlo
con total garantía: me basta con fijar esos parámetros en la configuración global de los tests.

## Escuchar las fricciones

Cada uno de estos cinco tipos de test apareció al dejar de aceptar una fricción como algo normal: una suite lenta por
cargar jsdom donde no hacía falta, tests de aceptación que obligaban a falsear la aplicación, una aplicación y unos
componentes probados en un entorno emulado, comportamientos que nadie comprobaba y stories que se habrían llenado de
mocks.

Sé que esto no es la solución definitiva. Enfrentarme a nuevos problemas, encontrar nuevas asperezas, trabajar con
nuevas personas y conocer nuevas opiniones irán moldeando mi forma de trabajar. Mientras sigamos siendo críticos con
ella, cada test incómodo nos dirá algo sobre lo que funciona y lo que no.

<script lang="ts" setup>
import { useData } from 'vitepress'

const { frontmatter } = useData()
</script>
