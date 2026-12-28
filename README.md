# Alquiler de casas

App para administrar los pagos de alquiler: cuota mensual, luz y agua por medidor, pagos, deudas y calendario de cobros.

![Vista de la app con datos inventados](vista.png)

## Archivos

- `index.html`: toda la app (HTML, CSS y JavaScript, sin compilación).
- `power-bi/alquileres-ejemplo.xlsx`: datos inventados para practicar en Power BI. Tablas `Alquileres`, `Cobros` y `Pagos`, unidas por `IdAlquiler`.

## Dónde funciona

La app usa la base de datos y las descargas de los artifacts de Claude (`claude.use('db')` y `claude.use('downloads')`). Abierta fuera de Claude, por ejemplo en GitHub Pages o con doble clic, no carga ni guarda datos. Para usarla en otro hosting hay que reemplazar esa base.

## Datos

- `unidades/{id}`: casa, cuarto, inquilino, día de pago, lecturas iniciales y condiciones de cobro.
- `meses/{id}_{AAAA-MM}`: lecturas, cuota y pagos de un mes.

Los totales y las deudas se calculan en la app. Este repositorio no contiene datos reales de inquilinos.
