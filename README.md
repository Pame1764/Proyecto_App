# ProyectosApp


## Bootstrap

1.  instalar dependencias

```bash
knpm install bootstrap
```

2.  agregar linea en angular.json

```bash
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.sass"
]

"scripts": [
  "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
]

```


## generar componentes

```bash

ng g c components/proyectos/ProyectosTableComponent --skip-tests


```