# Modulo 4 - Desarrollo de Aplicaciones Mobile Multiplataforma

Proyecto de evidencia del modulo 4 del curso "Desarrollo de Aplicaciones Mobile Multiplataforma con NativeScript, Angular y Redux".

Este modulo integra capacidades nativas del dispositivo y aseguramiento de calidad con pruebas automatizadas.

## Objetivos del modulo

- Integrar Firebase Cloud Messaging (FCM) con credenciales propias.
- Mostrar notificaciones entrantes con Toast dentro de la app.
- Compartir contenido de texto e imagen usando `social-share`.
- Tomar fotografias con la camara del dispositivo.
- Integrar Google Maps con cuenta propia y mostrar un marker.
- Probar logica Redux con Jasmine.
- Generar reporte JUnit desde Karma al ejecutar pruebas unitarias.

## Funcionalidades implementadas

- Laboratorio del modulo 4 en la vista `Browse`.
- Visualizacion del token FCM asignado al dispositivo.
- Suscripcion a notificaciones foreground/background y visualizacion en pantalla.
- Toast automatico cuando llega una notificacion.
- Boton para compartir texto (`@nativescript/social-share`).
- Boton para abrir camara y capturar imagen (`@nativescript/camera`).
- Vista previa de imagen capturada y boton para compartirla (`@nativescript/social-share`).
- Mapa Google con marker de referencia (`@nativescript/google-maps`).
- Suite Jasmine para el reducer `readNowReducer`.
- Configuracion de `karma-junit-reporter` con salida XML.

## Requisitos del entorno

- Node.js 18+
- npm 9+
- NativeScript CLI 9+
- Android Studio (para Android) o Xcode (para iOS)

## Instalacion

```bash
npm install
```

## Configuracion de Firebase (obligatoria para evidencias reales)

1. Crea o usa un proyecto propio en Firebase Console.
2. Registra la app Android con el mismo application id del proyecto (`org.nativescript.mobilecourse`).
3. Descarga `google-services.json` y colocalo en:

```bash
App_Resources/Android/src/google-services.json
```

4. Registra la app iOS en el mismo proyecto Firebase.
5. Descarga `GoogleService-Info.plist` y colocalo en:

```bash
App_Resources/iOS/GoogleService-Info.plist
```

6. Verifica que Firebase Cloud Messaging este habilitado en el proyecto.

## Configuracion de Google Maps (cuenta propia)

Reemplaza `YOUR_GOOGLE_MAPS_API_KEY` por tu API key real en:

- `App_Resources/Android/src/main/AndroidManifest.xml`
- `App_Resources/iOS/Info.plist`

## Ejecucion del proyecto

Levantar backend local:

```bash
npm run start:api
```

Ejecutar app en Android:

```bash
ns run android
```

Ejecutar app en iOS:

```bash
ns run ios
```

## Validacion funcional (checklist de entrega)

- [x] Token Firebase visible en la app.
- [x] Toast con notificacion entrante.
- [x] Componente para compartir texto.
- [x] Componente para tomar fotografia con camara.
- [x] Componente para compartir imagen capturada.
- [x] Mapa Google con marker visible.
- [x] Suite Jasmine que prueba al menos un reducer Redux.
- [x] Integracion Karma JUnit Reporter con archivo de salida.

## Pruebas unitarias

Ejecutar pruebas:

```bash
npm run test:unit
```

Resultado esperado:

- Ejecucion exitosa de la suite Jasmine del reducer.
- Generacion del archivo XML del reporter JUnit en:

```bash
test-results/junit/unit-tests.xml
```



## Estructura relevante del modulo 4

- `src/app/browse/`: vista laboratorio del modulo 4.
- `src/app/services/firebase-messaging.service.ts`: integracion FCM y Toast.
- `src/app/store/read-now.reducer.spec.ts`: pruebas Jasmine del reducer.
- `karma.conf.js`: configuracion Karma + JUnit Reporter.
- `test-results/junit/unit-tests.xml`: salida del reporter.
