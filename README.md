# Servicios

App Android para llevar el control de mantenimiento de varios vehículos (moto, cuatrimoto, carro, pickup y camión; diésel o gasolina). Desarrollo GF.

- Arma el plan de mantenimiento según el tipo, combustible y transmisión de cada vehículo.
- Con las lecturas de kilometraje calcula cuántos km recorres al día y estima la fecha del próximo servicio.
- Programa avisos en el teléfono antes de que toque cada servicio y cuando ya venció.
- Historial con costo, taller y notas; exporta a Excel (CSV) y guarda respaldos.

## Cómo se genera el APK

Cada cambio en la rama `main` compila el APK en GitHub Actions y lo publica en
**Releases → "Servicios - ultima version"** como `servicios.apk`.
También se puede lanzar a mano en **Actions → Build APK → Run workflow**.

El APK siempre se firma con la misma llave (`firma/`), así que cada versión nueva
se instala encima de la anterior sin perder los datos.
