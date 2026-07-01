const BASE_URL = 'http://localhost:4000/peliculas';

export const peliculasService = {

  async getAll() {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error('Error al obtener las películas');
    return res.json();
  },

  async getById(id) {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error('Película no encontrada');
    return res.json();
  },

  async create(pelicula) {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pelicula),
    });
    if (!res.ok) throw new Error('Error al crear la película');
    return res.json();
  },

  async update(id, pelicula) {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(pelicula),
    });
    if (!res.ok) throw new Error('Error al actualizar la película');
    return res.json();
  },

  async remove(id) {
    const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Error al eliminar la película');
    return res.json();
  },

};