# Alquiler de casas

App para administrar los pagos de alquiler: cuota mensual, luz y agua por medidor, pagos, deudas y calendario de cobros. Usa Firebase: Hosting, Firestore e ingreso con Google.

![Vista de la app con datos inventados](vista.png)

## Publicar

Hace falta Node.js. En esta carpeta:

```
npx firebase-tools@latest login
npx firebase-tools@latest deploy --only "hosting,firestore:rules"
```

## Configuración y seguridad

La app obtiene la configuración web de Firebase desde `/__/firebase/init.json`, una URL reservada de Firebase Hosting. Para probarla en local, usa `npx firebase-tools@latest serve --only hosting` en lugar de abrir el HTML directamente.

La clave web de Firebase es pública por diseño. Comprueba en [Google Cloud Console](https://console.cloud.google.com/apis/credentials) que esté restringida a las APIs necesarias de Firebase y que no permita otras APIs de Google Cloud. Usa claves separadas y restringidas para otros servicios. Si la clave se utilizó fuera de Firebase o no estaba restringida, revisa su uso y rótala antes de revocar la anterior. Quitarla del código no la revoca ni la elimina del historial de Git.

Los permisos de los datos se controlan mediante `firestore.rules`; verifica que las reglas estén desplegadas en el proyecto correcto.

## Grupos y permisos

Cada grupo tiene sus propias casas, y todos sus miembros ven y editan lo mismo. Quien crea el grupo agrega o quita personas desde la app, con su correo de Google.

Solo pueden crear grupos los correos de la colección `permitidos`, que se edita en la consola de Firebase: el ID del documento es el correo en minúsculas. Quien solo fue agregado a un grupo no necesita estar ahí.

## Archivos

- `public/index.html`: la app.
- `public/nube.js`: conexión con Firebase, ingreso, grupos y copias de seguridad.
- `firestore.rules`: permisos de la base de datos.
- `power-bi/alquileres-ejemplo.xlsx`: datos inventados para practicar en Power BI.

## Datos

- `grupos/{grupo}`: nombre, quién lo creó y correos de sus miembros. Dentro de cada grupo:
- `unidades/{id}`: casa, cuarto, inquilino, día de pago, lecturas iniciales y condiciones de cobro.
- `meses/{id}_{AAAA-MM}`: lecturas, cuota y pagos de un mes.

Las copias de seguridad (`copia-alquileres-*.json`) tienen datos de inquilinos: no las subas al repositorio.
