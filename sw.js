//asignar un nombre y versión al cache
const CACHE_NAME = 'v2_pwa_app_cache',
  urlsToCache = [
    './',
    'index.html',
    'css/style.css',
    'js/scripts.js',
    'img/favicon.png',
    'img/android-chrome-192x192.png',
    'img/android-chrome-512x512.png',
    'img/apple-touch-icon.png',
    'img/favicon-16x16.png',
    'img/favicon-32x32.png'
  ]


//durante la fase de instalación, generalmente se almacena en caché los activos estáticos
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache)
          .then(() => self.skipWaiting())
      })
      .catch(err => console.log('Falló registro de cache', err))
  )
})

//una vez que se instala el SW, se activa y busca los recursos para hacer que funcione sin conexión
self.addEventListener('activate', e => {
  const cacheWhitelist = [CACHE_NAME]

  e.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            //Eliminamos lo que ya no se necesita en cache
            if (cacheWhitelist.indexOf(cacheName) === -1) {
              return caches.delete(cacheName)
            }
          })
        )
      })
      // Le indica al SW activar el cache actual
      .then(() => self.clients.claim())
  )
})

  self.addEventListener('fetch', event => {

    const offLineResp = new Response(` 
  <!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sin conexión</title>
  <!-- Bootstrap CSS -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <style>
    body {
      background-color: #f8f9fa;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      text-align: center;
      flex-direction: column;
    }
    h1 {
      font-size: 2rem;
      color: #343a40;
      margin-bottom: 1rem;
    }
    p {
      color: #6c757d;
      margin-bottom: 2rem;
    }
    img {
      width: 200px;
      opacity: 0.9;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>¡Ups! Parece que no puedes acceder a Dancito Shop</h1>
    <p>Revisa tu conexión a internet o vuelve mas tarde😊</p>
  </div>
  
  </body>
  </html>  
    `, {
    headers: {
        'Content-Type': 'text/html'
    }
});

    const resp = fetch(event.request)
                 .catch(() => offLineResp);

    event.respondWith(resp);
});