<template>
  <div class="modal-overlay" @click.self="$emit('cerrar')">
    <div class="modal">

      <div class="modal-header">
        <h2 class="modal-title">{{ modoEdicion ? 'Editar película' : 'Nueva película' }}</h2>
        <button class="modal-close" @click="$emit('cerrar')">✕</button>
      </div>

      <div class="modal-body">
        <div class="field">
          <label class="field-label">Título</label>
          <input v-model="form.titulo" class="field-input" type="text" placeholder="Ej: Interstellar" />
        </div>

        <div class="field-row">
          <div class="field">
            <label class="field-label">Año</label>
            <input v-model.number="form.anio" class="field-input" type="number" placeholder="2014" />
          </div>
          <div class="field">
            <label class="field-label">Estrellas (1-5)</label>
            <input v-model.number="form.estrellas" class="field-input" type="number" min="1" max="5" />
          </div>
        </div>

        <div class="field">
          <label class="field-label">Género</label>
          <input v-model="form.genero" class="field-input" type="text" placeholder="Ej: Ciencia ficción" />
        </div>

        <div class="field">
          <label class="field-label">Descripción</label>
          <textarea v-model="form.descripcion" class="field-textarea" placeholder="Breve sinopsis..."></textarea>
        </div>

        <div class="field">
          <label class="field-label">Nombre del archivo de imagen</label>
          <input v-model="form.imagen" class="field-input" type="text" placeholder="Ej: p5.jpg" />
          <span class="field-hint">El archivo debe existir en src/img/ del backend</span>
        </div>

        <div class="field">
          <label class="field-label">Etiquetas (separadas por coma)</label>
          <input v-model="etiquetasTexto" class="field-input" type="text" placeholder="Ej: drama, espacio" />
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn btn-secondary" @click="$emit('cerrar')">Cancelar</button>
        <button class="btn btn-primary"   @click="guardar">
          {{ modoEdicion ? 'Guardar cambios' : 'Crear película' }}
        </button>
      </div>

    </div>
  </div>
</template>

<script>
export default {
  name: 'PeliculaForm',

  props: {
    peliculaEditar: {
      type: Object,
      default: null,
    },
  },

  emits: ['guardar', 'cerrar'],

  data() {
    return {
      form: { titulo: '', anio: null, genero: '', estrellas: 0, descripcion: '', imagen: '', etiquetas: [] },
      etiquetasTexto: '',
    };
  },

  computed: {
    modoEdicion() {
      return this.peliculaEditar !== null;
    },
  },

  watch: {
    peliculaEditar: {
      immediate: true,
      handler(nuevaPelicula) {
        if (nuevaPelicula) {
          this.form = { ...nuevaPelicula };
          this.etiquetasTexto = (nuevaPelicula.etiquetas || []).join(', ');
        } else {
          this.form = { titulo: '', anio: null, genero: '', estrellas: 0, descripcion: '', imagen: '', etiquetas: [] };
          this.etiquetasTexto = '';
        }
      },
    },
  },

  methods: {
    guardar() {
      if (!this.form.titulo.trim() || !this.form.genero.trim()) {
        alert('El título y el género son obligatorios');
        return;
      }
      const etiquetas = this.etiquetasTexto
        .split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0);

      this.$emit('guardar', { ...this.form, etiquetas });
    },
  },
};
</script>