self.addEventListener("push", (event) => {
  let data = {};

  try {
    data = event.data ? event.data.json() : {};
  } catch (error) {
    data = {
      title: "TARGET POINT (SKT)",
      body: event.data ? event.data.text() : "ئاماژەیەکی نوێ بڵاوکراوەتەوە."
    };
  }

  const title = data.title || "TARGET POINT (SKT)";
  const options = {
    body: data.body || "ئاماژەیەکی نوێ بڵاوکراوەتەوە.",
    icon: data.icon || "./icon.png",
    badge: data.badge || "./icon.png",
    data: {
      url: data.url || "./"
    },
    vibrate: [200, 100, 200],
    tag: data.tag || "skt-new-signal",
    renotify: true
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const targetUrl = new URL(
    event.notification.data?.url || "./",
    self.location.origin
  ).href;

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.startsWith(self.location.origin) && "focus" in client) {
          return client.focus();
        }
      }

      return clients.openWindow(targetUrl);
    })
  );
});
