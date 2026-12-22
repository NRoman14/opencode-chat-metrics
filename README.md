# Métricas del chat para OpenCode

Añade actividad, duración, contexto confirmado y velocidad de generación al pie del editor del chat.

## Características

- Estado de la ejecución y tiempo transcurrido.
- Tokens de contexto, límite del modelo y porcentaje confirmado.
- Estimación de velocidad durante la generación y media confirmada al terminar.
- Compatibilidad con el editor original o compacto, con o sin gestor de paneles.

## Requisitos

- OpenCode **2.6.4**.
- Node.js 24 o posterior para las pruebas de lógica; Node.js 26.4 o posterior para el runtime Node de OpenTUI.
- Bun 1.3.14 o posterior para el runtime de terminal y sus pruebas.

## Instalación

Desde la raíz del repositorio:

```sh
npm ci
```

Añade la ruta absoluta del repositorio a la lista `plugins` de `cli.json` en el directorio de configuración de OpenCode, sin sustituir las entradas existentes:

```json
{
  "plugins": [
    {
      "package": "C:/plugins/chat-metrics"
    }
  ]
}
```

Sustituye la ruta del ejemplo por la ubicación real y reinicia OpenCode. La extensión puede activarse o desactivarse desde `/plugins`.

## Funcionamiento

La estimación durante el streaming se identifica con `≈` y «estim.». Utiliza el texto recibido dividido entre cuatro sobre una ventana de dos segundos: no es un conteo exacto y no incluye razonamiento oculto. Al terminar se sustituye, cuando hay datos, por la media de tokens de salida y razonamiento confirmados del último turno. El tiempo de herramientas no forma parte del denominador.

El contexto no se extrapola mientras se genera una respuesta. El plugin solo lee la caché del host y relojes locales. Al desactivarlo se retira el reemplazo del pie y reaparece el componente nativo.

## Compatibilidad y límites

No compacta el editor, altera adjuntos ni consulta al proveedor. Las cifras disponibles dependen de la información confirmada que publique OpenCode.

## Desarrollo

```sh
npm test
npm run typecheck
```

Las pruebas de lógica no sustituyen la comprobación interactiva en OpenCode. Cualquier cambio en adaptadores internos requiere verificar la versión del host y el ciclo de activación y descarga.
