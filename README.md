# Laboratorio reactivo con Angular

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.4.


Este proyecto es una implementación de una arquitectura frontend moderna utilizando Angular 18+, enfocada en la eficiencia, el manejo de estado reactivo y la seguridad en las comunicaciones HTTP.

# Funcionalidades e implementación técnica

1. Gestión de estado con Angular Signals

Esta aplicación usa Signals.

- Se utiliza el patrón de "Estado Privado / Exposición de solo Lectura" mediante  `computed()`. Esto evita que los componentes muten los datos directamente asegurando una unidireccionalidad de los datos (Single Source of Truth).

2. Consumo de API Asíncrono
La aplicación se conecta con una API REST externa para la gestión de usuarios.

- Toda la lógica de comunicación reside en un Servicio Injectable, manteniendo los componentes "delgados" (Lean Components) y dedicacos exclusivamente a la lógica de presentación

3. Interceptores funcionales (Seguridad)

Se implementó un `HttpInterceotorFn` para la manipulación global de peticiones.

- El interceptor añade automáticamente un Token de Authorización (JWT) en la cabeceras de cada petición. Esto centraliza la seguridad y evita repetir código en cada llamada HTTP


4. Nuevo flujo de control (@if / @for)

Se utiliza la sintaxis de control de flujo introducida de las versiones más recientes de Angular.

- El uso de @for con la clausula `track` mejora drásticamente el rendimiento del renderizado en el DOM  al identificar de forma única cada elemento, evitando re-renderizados innecesarios.

# Requisitos

1. Node.js V20 o superior
2. Angular CLI
3. Intalar dependencias `npm install`
4. Ejecutar el servidor de desarollo `ng serve`
