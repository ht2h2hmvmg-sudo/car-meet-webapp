// simple mock API - replace with real backend later
const api = {
  get: async (route) => {
    if (route === "/events") {
      return {
        data: [
          {
            id: 1,
            title: "Raduno Volkswagen GTI",
            location: "Ostuni",
            date: "2025-04-20",
            image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80"
          },
          {
            id: 2,
            title: "Raduno Auto Tuning Bari",
            location: "Bari",
            date: "2025-05-03",
            image: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&q=80"
          }
        ]
      };
    }

    if (route.startsWith("/events/")) {
      const id = route.split("/")[2];
      return {
        data: {
          id,
          title: "Raduno speciale",
          location: "Lecce",
          date: "2025-06-10",
          description: "Evento dedicato agli appassionati di auto sportive.",
          image: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&q=80"
        }
      };
    }
    return { data: [] };
  },

  post: async (route, payload) => {
    console.log("POST", route, payload);
    return { data: { ok: true } };
  }
};

export default api;
