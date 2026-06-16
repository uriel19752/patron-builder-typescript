# Proyecto Parcial: Cloud Infrastructure Builder

**Nombre del Estudiante:** Uriel Axel Calyeca Pérez  
**Materia:** Patrones Orientados a Objetos  
**Tecnología:** TypeScript  

---

## Problema que se está resolviendo

Cuando se realiza aprovisionamiento de infraestructura mediante código, la creación de servidores virtuales utilizando constructores comunes se vuelve muy compleja. Pasar todos los datos en una sola línea (`new CloudServer("4 Cores", "16GB", "500GB", "Ubuntu", [80, 443])`) provoca errores si se confunde el orden de los strings y obliga a pasar parámetros por defecto o vacíos cuando no se necesitan abrir puertos de red.

### Solución:
El proyecto implementa el patrón de diseño **Builder** mediante la clase `ServerBuilder`. Esta solución permite separar la representación del servidor de su proceso de construcción. El desarrollador puede configurar el hardware y el sistema operativo de un `CloudServer` de forma fluida paso a paso mediante llamadas a métodos legibles. El constructor se encarga de estructurar el objeto y lo entrega completamente listo e instanciado al ejecutar el método `.build()`.

---

## Estructura de las clases

Dando cumplimiento estricto a las restricciones de la rúbrica del parcial, el proyecto prescinde de un objeto Director y de interfaces abstractas complejas, utilizando únicamente:

* **`CloudServer` (Producto):** Es la clase del objeto final que queremos obtener. Almacena el estado de la infraestructura (procesador, memoria, almacenamiento, sistema operativo y puertos) y contiene un método para imprimir los datos finales en la consola.
* **`ServerBuilder` (Constructor):** Encapsula el proceso de armado del servidor. Contiene métodos encadenables (`return this`) que configuran los componentes de forma independiente y el método obligatorio `build()` para retornar el producto terminado.

---

## Ejemplo de uso del Builder

La sintaxis fluida del patrón permite inicializar arquitecturas de servidores legibles y fáciles de mantener:

```typescript
import { ServerBuilder } from "./index";

// Construcción paso a paso de un servidor virtualizado
const miServidor = new ServerBuilder()
    .setOS("Ubuntu Server 24.04 LTS")
    .setCPU("4 Cores")
    .setRAM("16GB")
    .setStorage("500GB SSD")
    .allowPort(443) // Abre puerto HTTPS seguro
    .build();

// Despliegue de la configuración
miServidor.mostrarConfiguracion();
