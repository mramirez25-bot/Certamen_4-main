<template>
  <div class="app">

    <header class="header">
      <div class="header-inner">
        <div>
          <h1 class="header-title">Cartelera</h1>
          <p class="header-sub">Catálogo de películas — Certamen N° 4</p>
        </div>
        <button class="btn btn-primary" @click="abrirModalCrear">+ Agregar película</button>
      </div>
    </header>

    <main class="main">

      <div v-if="error" class="alert alert-error">{{ error }}</div>

      <div v-if="cargando" class="loading">
        <div class="spinner"></div>
        <p>Cargando cartelera...</p>
      </div>

      <div v-else-if="peliculas.length === 0 && !error" class="empty">
        <p>No hay películas en la cartelera.</p>
        <button class="btn btn-primary" @click="abrirModalCrear">Agregar la primera</button>
      </div>

      <div v-else class="grid">
        <PeliculaCard
          v-for="pelicula in peliculas"
          :key="pelicula.id"
          :pelicula="pelicula"
          @editar="abrirModalEditar"
          @eliminar="eliminarPelicula"
        />
      </div>

      <p v-if="peliculas.length > 0" class="count">
        {{ peliculas.length }} película{{ peliculas.length !== 1 ? 's' : '' }} en cartelera
      </p>

    </main>

    <PeliculaForm
      v-if="mostrarModal"
      :peliculaEditar="peliculaSeleccionada"
      @guardar="guardarPelicula"
      @cerrar="cerrarModal"
    />

  </div>
</template>

<script>
import PeliculaCard from './components/PeliculaCard.vue'
import PeliculaForm from './components/PeliculaForm.vue'
import { peliculasService } from './services/peliculasService.js'

export default {
  name: 'App',
  components: { PeliculaCard, PeliculaForm },

  data() {
    return {
      peliculas: [],
      cargando: false,
      error: null,
      mostrarModal: false,
      peliculaSeleccionada: null,
    }
  },

  mounted() {
    this.cargarPeliculas()
  },

  methods: {
    async cargarPeliculas() {
      this.cargando = true
      this.error = null
      try {
        this.peliculas = await peliculasService.getAll()
      } catch (e) {
        this.error = 'No se pudo conectar con el backend. ¿Está corriendo en puerto 4000?'
      } finally {
        this.cargando = false
      }
    },

    abrirModalCrear() {
      this.peliculaSeleccionada = null
      this.mostrarModal = true
    },

    abrirModalEditar(pelicula) {
      this.peliculaSeleccionada = pelicula
      this.mostrarModal = true
    },

    async guardarPelicula(datosFormulario) {
      try {
        if (this.peliculaSeleccionada) {
          const actualizada = await peliculasService.update(this.peliculaSeleccionada.id, datosFormulario)
          const idx = this.peliculas.findIndex(p => p.id === actualizada.id)
          if (idx !== -1) this.peliculas[idx] = actualizada
        } else {
          const nueva = await peliculasService.create(datosFormulario)
          this.peliculas.push(nueva)
        }
        this.cerrarModal()
      } catch (e) {
        this.error = e.message
      }
    },

    async eliminarPelicula(id) {
      if (!confirm('¿Seguro que quieres eliminar esta película?')) return
      try {
        await peliculasService.remove(id)
        this.peliculas = this.peliculas.filter(p => p.id !== id)
      } catch (e) {
        this.error = e.message
      }
    },

    cerrarModal() {
      this.mostrarModal = false
      this.peliculaSeleccionada = null
    },
  },
}
</script>