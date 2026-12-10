# Transcripción del subconjunto del Service Landscape

Hoja de trabajo para completar el espacio de selección de dominio con el subconjunto de Service Domains
que el contexto de aplicación necesita: de dónde sale cada dato, con qué se verifica y qué límite tiene.

**Lo que este insumo ya no dice.** Afirmaba que el detalle de cada Service Domain no se puede traer con
una herramienta de lectura de páginas y que por eso la descripción, el control record y las operaciones
son trabajo manual. Dos cosas cambiaron después. La fuente apareció: el **documento OpenAPI publicado
de cada Service Domain**, que es su Semantic API, y es hoy la única fuente admisible de la definición
de una capacidad y de los nombres de sus **behavior qualifiers**. Y el alcance se achicó: **una entrada
no transcribe operaciones**, porque el estándar nombra una capacidad y la superficie que un producto
expone la decide el producto, entre los cinco términos de acción que la línea deriva. `Term Deposit`
tiene su definición transcrita así y sus diez subdivisiones nombradas; las otras cuatro entradas siguen
parafraseadas y sin subdivisiones. La forma vigente de una entrada está en el doc 1 §7 de esta fase,
transcrita del archivo real.

**Lo que sigue vigente:** el método de extracción, la regla de que ante una discrepancia sobre la
jerarquía manda el documento oficial, y el límite de los cinco action terms derivables.

## Qué es este insumo

La hoja de trabajo para completar `service-landscape.json` con el subconjunto de Service Domains que
el contexto de aplicación necesita. Hoy el archivo trae dos entradas, y por eso una demostración de
la herramienta se lee más pobre de lo que el mecanismo es: fue el hallazgo 3 de la revisión externa
del 2026-10-28, cuya causa real es de datos y no de diseño.

**Qué no es.** No es una decisión. El subconjunto ya está declarado en el marco y el formato ya está
fijado por el esquema; esto solo ordena el trabajo para que transcribir sea mecánico.

**Quién lo llena.** El autor, leyendo el portal público de BIAN v14.0. No se completa de memoria ni
por inferencia: `controlRecord` y las operaciones de un Service Domain son contenido del estándar, y
lo que se invente rompe la alineación que es el objetivo general del proyecto.

## De dónde sale el subconjunto, y verificado contra el portal

El subconjunto de capacidades candidatas lo declara `MR-00_Teoria_BIAN.md` §8. El **2026-11-02 se
verificó contra el portal público**, en la vista matriz del Service Landscape v14.0:

```
https://bian.org/servicelandscape-14-0-0/views/view_54081.html
```

**Los cuarenta y seis nombres del subconjunto existen en v14.0 y están donde §8 los pone.** La vista
confirma además a qué Business Area pertenece cada Business Domain, que es el campo que no hace falta
buscar por capacidad.

**Qué corrigió esa verificación.** El código declaraba `Party Reference Data Directory` en
`Reference Data / Party`, y el 2026-11-02 **se movió mal**: se razonó desde §3 en lugar del
portal. La vista es inequívoca en dos cosas: el Business Domain `Party` del área `Reference Data`
contiene solo `Party Routing Profile` y `Legal Entity Directory`, y `Party Reference Data Directory`
aparece bajo `Sales and Service / Customer Management`, que es exactamente donde §8 lo ponía.
**MR-00 §8 tenía razón y el código estaba mal desde antes.** Quedó corregido.

De ahí sale una regla para esta transcripción: **cuando el documento del marco y el portal
discrepan, manda el portal**, y la discrepancia se anota. Lo contrario es lo que produjo el error.

**Qué queda sin resolver de MR-00.** §3 cierra diciendo que «diez Business Domains corresponden al
tipo de productos que construye el contexto», y el subconjunto de §8 tiene **nueve** filas, que es lo
que el portal sostiene. La frase de §3 es la que está de más, no la tabla. Se ajusta al revisar ese
insumo.

## Qué falta por entrada

El esquema exige ocho campos, y de los Service Domains del subconjunto solo se conoce el nombre. Los dos de lenguaje llano, `plainName` y `plainDescription`, son redacción propia de la línea y no se consultan en el portal.

| Campo | De dónde sale | Estado |
| :-- | :-- | :-- |
| `businessArea` | MR-00 §3, por el Business Domain | Se deriva de la tabla, sin consultar el portal |
| `businessDomain` | MR-00 §8, es la columna que agrupa | Se deriva de la tabla |
| `serviceDomain` | MR-00 §8 | Se deriva de la tabla |
| `description` | Portal: el propósito del Service Domain, en lenguaje de negocio | **Falta** |
| `controlRecord` | Portal: la entidad de información que el Service Domain gobierna | **Falta** |
| `suggestedAggregate` | Se escribe del `serviceDomain` en PascalCase, sin espacios | Se deriva, pero conviene revisarlo cuando el nombre es largo |
| `behaviorQualifiers` | Documento oficial: los nombres de las partes en que divide su control record | **Falta**, y una entrada se deriva sin ellos |

**Qué da el portal y qué no, comprobado el 2026-11-02.** Las vistas del Service Landscape
—`view_54081`, `view_54486` y `view_54054`— dan **solo nombres y la jerarquía**: ninguna trae
descripción, control record ni subdivisiones. Ese detalle vive en la página de cada Service Domain
(`servicelandscape-14-0-0/object_NN.html?object=<id>`), que se arma con JavaScript, así que no se
puede traer con una herramienta de lectura de páginas: **hay que abrirla en un navegador**. Tampoco
se encontró un export público de v14.0 con control records. Por eso los campos marcados arriba son
trabajo manual y no se pueden inferir: inferirlos es inventar contenido del estándar.

## El límite que acota qué operaciones ofrece la línea

De los diecisiete action terms que el estándar normaliza, **esta release deriva cinco**: `Initiate`,
`Update`, `Retrieve`, `Execute` y `Control`. Son los cinco que la pregunta de operaciones ofrece, los
mismos para toda capacidad, y son los que tienen plantilla.

**Consecuencia para la transcripción.** Ninguna: una entrada no lleva operaciones, así que ampliar el
juego de términos derivables no obliga a volver al portal por ningún dato. Lo que una capacidad usa en
su propia superficie publicada queda anotado donde se la transcriba, como dato del estándar y no como
contenido del espacio de selección.

## Forma de una entrada

Tomada del archivo real, que es la referencia que no se desalinea:

```json
{
  "businessArea": "Operations and Execution",
  "businessDomain": "Loans and Deposits",
  "serviceDomain": "Term Deposit",
  "description": "Handles the opening and servicing of term deposits, including the master agreements that set the standard conditions with the customer.",
  "controlRecord": "Term Deposit Facility",
  "suggestedAggregate": "TermDeposit",
  "behaviorQualifiers": [{ "name": "Interest", "plainName": "Interest earned" }]
}
```

Reglas de forma que el esquema o el script de validación hacen cumplir:

- Todo el contenido en inglés, con los términos del estándar tal como el estándar los publica.
- `name` de una subdivisión en PascalCase y único dentro de su Service Domain, porque nombra el
  segmento de ruta y el calificador de toda operación derivada sobre ella.
- `serviceDomain` tiene que ser único en todo el archivo.
- Una entrada que declare operaciones se rechaza: la superficie es del producto.

## Cómo se comprueba

```bash
cd Codigo/bsl-assets
npm run verify:artifacts -w @bsl/cli
```

Valida el archivo contra su esquema con ajv y comprueba la unicidad que el esquema no puede
expresar. Después, para ver una entrada nueva funcionando de punta a punta:

```bash
npm run verify:generation -w @bsl/cli
```

**Una entrada nueva no es visible para la herramienta instalada hasta republicarla**, porque los
artefactos declarativos viajan dentro del paquete. Es el mismo efecto que el catálogo tuvo mientras la
herramienta lo resolvía por versión fija.

## Las nueve agrupaciones por transcribir

Verificadas contra la vista matriz de v14.0. Son **dos** Business Areas y **nueve** Business
Domains. Las dos entradas que ya existen quedan marcadas.

### Sales and Service · 24 Service Domains

| Business Domain | Service Domains |
| :-- | :-- |
| Customer Management | Customer Relationship Management · Customer Agreement · Customer Credit Rating · Customer Consent · Customer Product And Service Eligibility · Customer Access Entitlement · Customer Event History · Customer Financial Insights · **Party Reference Data Directory (ya está)** |
| Sales | Customer Offer · Lead and Opportunity Management · Party Lifecycle Management · Underwriting · Product Matching |
| Servicing | Servicing Issue · Customer Case · Customer Case Management · Servicing Order · Payment Order Initiation |
| Cross Channel | Party Authentication · Transaction Authorization · Session Dialogue · Contact Handler · Service Directory |

### Operations and Execution · 22 Service Domains

| Business Domain | Service Domains |
| :-- | :-- |
| Loans and Deposits | Consumer Loan · Loan · Current Account · Savings Account · Standing Order · **Term Deposit (ya está)** |
| Payments | Payment Orchestration · Payment Rail · Payment Settlement · Payment Confirmation · Financial Gateway |
| Account Management | Customer Position · Transaction Engine · Account Reconciliation · Fraud Evaluation |
| Operational Services | Disbursement · Delinquent Account Handling · Customer Billing · Channel Activity History |
| Collateral Administration | Collections · Collateral Asset Administration · Party Asset Directory |

**Cuántas son.** Cuarenta y seis, de las cuales dos están transcritas. No hace falta hacerlas todas
de una vez: cada entrada completa es utilizable por sí sola, y el síntoma del hallazgo 3 —que la
herramienta parezca servir para dos productos— desaparece alrededor de la quinta o sexta.

**Dónde conviene empezar.** Por `Loans and Deposits`, que es donde está el producto de referencia y
donde el laboratorio construye: `Current Account` y `Savings Account` comparten estructura con
`Term Deposit`, así que son las entradas más rápidas y las que mejor muestran la variabilidad.
