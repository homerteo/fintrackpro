# FinTrackPro

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.


# Por qué este proyecto.
Este es un proyecto de estudio y repaso, no tiene fines de solucionar un problema real o de tener algún fin comercial. Lo desarrollé a partir de un reto propuesto por una IA y trabajé los siguientes puntos:

## Procesamiento con web workers
Se implementó un simulador de un socket que emite datos cada 50ms, por lo que se implementó un web worker que mapea los datos en segundo plano. 

## Patrón Strategy e InjectionToken
Se definió una interfaz RuleStrategy para estandarizar el comportamiento de las reglas de filtrado (GreaterThanStrategy, BetweenStrategy). Mediante el uso de un InjectionToken multi-proveedor (RULE_STRATEGIES), las estrategias se registran e inyectan dinámicamente en el RuleEvaluatorService.

Esto se hizo para cumplir con el principio de abierto/cerrado de SOLID. El motor de evaluación está abierto a extensión (se pueden agregar decenas de nuevos operadores) pero cerrado a modificación (no hace falta alterar ningún switch o if-else existente dentro del servicio evaluador al añadir un operador).

## Optimización visual y rendimiento css en streams de alta frecuencia
Fijación de Layout (table-layout: fixed): Evita la recalculación de anchos de columna en tablas nativas cuando se insertan nuevas filas.

Animaciones en GPU (@keyframes con desvanecimiento prolongado): Uso de porcentajes en la animación CSS para retener el color de resalte durante el intervalo del bufferTime(1000) y degradarlo a lo largo de 3 segundos.

Animaciones Escalonadas (Staggering): Uso del índice del bucle @for ($index) mediante [style.animation-delay.ms]="$index * 30" para retrasar progresivamente la aparición de las filas en el DOM.

Al recibir bloques de datos mediante bufferTime, la inserción simultánea de múltiples elementos causa un Efecto Estampida, saturando el pipeline de renderizado del navegador (Reflow/Layout shift). El staggering dosifica el inicio de las animaciones en micro-lotes de milisegundos, reduciendo el trabajo simultáneo de la CPU y manteniendo la fluidez a 60 FPS.

## Formularios Reactivos Dinámicos Basados en Metadatos de Dominio
Se diseñó un RuleFormComponent que se conecta a las metadatos visuales (uiConfig) expuestos por cada RuleStrategy. Se enlazó el valor del control de formulario con la primitiva toSignal(), una señal derivada computed() para determinar el tipo de control requerido, y un effect() para habilitar/deshabilitar condicionalmente los campos del FormGroup.
Esto permite que el formulario construya o adapte su estructura en tiempo de ejecución según el operador seleccionado. El uso de effect() en lugar de .subscribe() previene desfasajes reactivos (race conditions) durante el ciclo de cambio de detección de Angular y evita fugas de memoria por suscripciones no canceladas.

## Custom Signal Store Global con Persistencia Auto-Sincronizada (SSR-Safe)
Se creó un servicio singleton en la capa core/ (DashboardStoreService) que encapsula el estado global mediante Signals independientes y privados (_theme, _isPaused, _bufferFrequencyMs), exponiéndolos como señales de solo lectura (.asReadonly()). Un effect() consolida el estado mediante un computed() y lo persiste automáticamente en localStorage usando verificaciones con PLATFORM_ID.
Esto proporciona un manejo de estado global ligero y reactivo sin el sobrecosto (boilerplate) de librerías externas. La inclusión de isPlatformBrowser garantiza la compatibilidad con el renderizado del lado del servidor (SSR / Angular Universal) al evitar llamadas directas a APIs del navegador (window/localStorage) cuando se ejecuta en el servidor.
