<template>
  <div class="card">
    <div class="card-img-wrapper">
      <img
        :src="imgUrl"
        :alt="pelicula.titulo"
        class="card-img"
        @error="onImgError"
      />
    </div>

    <div class="card-body">
      <span class="card-genre">{{ pelicula.genero }}</span>
      <h3 class="card-title">{{ pelicula.titulo }}</h3>
      <p class="card-year">{{ pelicula.anio }}</p>

      <div class="card-stars">
        <span v-for="n in 5" :key="n" :class="{ 'empty-star': n > pelicula.estrellas }">★</span>
      </div>

      <p class="card-desc">{{ pelicula.descripcion }}</p>
      <p class="card-desc">{{ pelicula.duracion }}</p>

      <div class="card-tags" v-if="pelicula.etiquetas && pelicula.etiquetas.length">
        <span class="tag" v-for="tag in pelicula.etiquetas" :key="tag">{{ tag }}</span>
      </div>
    </div>

    <div class="card-actions">
      <button class="btn btn-edit"   @click="$emit('editar', pelicula)">Editar</button>
      <button class="btn btn-delete" @click="$emit('eliminar', pelicula.id)">Eliminar</button>
    </div>
  </div>
</template>

<script>
const BASE_URL = 'http://localhost:4000';

export default {
  name: 'PeliculaCard',

  props: {
    pelicula: {
      type: Object,
      required: true,
    },
  },

  emits: ['editar', 'eliminar'],

  computed: {
    imgUrl() {
      if (!this.pelicula.imagen) return '';
      return `${BASE_URL}/img/${this.pelicula.imagen}`;
    },
  },

  methods: {
    onImgError(e) {
      e.target.style.display = 'none';
    },
  },
};
</script>