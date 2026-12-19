const CACHE = 'v5'

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll([
        './',
        './index.html'
      ])
    })
  )
  self.skipWaiting()
})

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE) return caches.delete(key)
      }))
    }).then(function () {
      return self.clients.claim()
    })
  )
})

self.addEventListener('fetch', function (event) {
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).then(function (response) {
        const responseClone = response.clone()
        caches.open(CACHE).then(function (cache) {
          cache.put(event.request, responseClone)
        })
        return response
      }).catch(function () {
        return caches.match(event.request).then(function (response) {
          return response || caches.match('./index.html')
        })
      })
    )
    return
  }
  event.respondWith(caches.match(event.request).then(function (response) {
    return response || fetch(event.request)
  }))
})
