# Llave de firma

`llave.jks` es la llave con la que se firma el APK de Servicios. **No la borres ni la cambies.**

Android identifica una app por su firma. Mientras todas las compilaciones usen
esta misma llave, cada versión nueva se instala encima de la anterior y el
historial de servicios se conserva. Si la llave cambia, Android rechaza la
instalación y habría que desinstalar la app, perdiendo los datos.

- Alias: `servicio`
- La contraseña está en `clave.txt`, o en el secreto `KEYSTORE_PASSWORD`
  del repositorio si algún día lo configuras (ese tiene prioridad).

## Importante

Este repositorio debe ser privado para que la llave pueda vivir aquí. **Si alguna vez
lo vuelves público, avisa antes**: habría que generar una llave nueva.
