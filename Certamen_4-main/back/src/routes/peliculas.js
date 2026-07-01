const express = require('express');
const router = express.Router();

let peliculas = [
    {
        id: 1,
        titulo: 'Interstellar',
        anio: 2014,
        genero: 'Ciencia ficción',
        estrellas: 5,
        descripcion: 'Un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.',
        imagen: 'dpg.jpg',
        duracion: "2h 49m",
        etiquetas: ['espacio', 'drama']
    },
    {
        id: 2,
        titulo: 'Coco',
        anio: 2017,
        genero: 'Animación',
        estrellas: 5,
        descripcion: 'Un niño mexicano viaja a la Tierra de los Muertos para descubrir la verdad sobre su familia y la música.',
        imagen: 'dpg_2.jpg',
        duracion: "1h 45m",
        etiquetas: ['familiar', 'musical']
    },
    {
        id: 3,
        titulo: 'Mad Max: Fury Road',
        anio: 2015,
        genero: 'Acción',
        estrellas: 4,
        descripcion: 'En un desierto post-apocalíptico, Furiosa y Max luchan por escapar de un tirano y sus seguidores.',
        imagen: 'dpg_3jpg',
        duracion: "2h",
        etiquetas: ['accion', 'distopia']
    },
    {
        id: 4,
        titulo: 'Your Name',
        anio: 2016,
        genero: 'Anime',
        estrellas: 5,
        descripcion: 'Dos adolescentes descubren que están intercambiando cuerpos misteriosamente y deben encontrarse.',
        imagen: 'dpg_4jpg',
        duracion: "1h 50m",
        etiquetas: ['romance', 'fantasia']
    },
    {
        id: 5,
        titulo: 'Mortal Kombat',
        anio: 2021,
        genero: 'Accion',
        estrellas: 5,
        descripcion: 'Un combate con participantes que fueron elegidos para defender el la tierra.',
        imagen: 'dpg_5jpg',
        duracion: "1h 50m",
        etiquetas: ['accion', 'sangreinto']
    },
    {
        id: 6,
        titulo: 'Avatar',
        anio: 2009,
        genero: 'Accion',
        estrellas: 5,
        descripcion: 'Un hombre que cambio de cuerpo para pasarse de su especie pero algo cambia.',
        imagen: 'dpg_6jpg',
        duracion: "2h 42m",
        etiquetas: ['romance', 'accion']
    },
];

// GET /peliculas
router.get('/', (req, res) => {
    res.json(peliculas);
});

// GET /peliculas/:id
router.get('/:id', (req, res) => {
    const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
    if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });
    res.json(pelicula);
});

// POST /peliculas
router.post('/', (req, res) => {
    const { titulo, anio, genero, estrellas, descripcion, imagen, etiquetas } = req.body;
    const nuevoId = peliculas.length > 0
        ? peliculas[peliculas.length - 1].id + 1
        : 1;
    const nuevaPelicula = {
        id: nuevoId,
        titulo,
        anio,
        genero,
        estrellas: estrellas || 0,
        descripcion: descripcion || '',
        imagen: imagen || '',
        duracion,
        etiquetas: etiquetas || [],
    };
    peliculas.push(nuevaPelicula);
    res.status(201).json(nuevaPelicula);
});

// PUT /peliculas/:id
router.put('/:id', (req, res) => {
    const pelicula = peliculas.find(p => p.id === parseInt(req.params.id));
    if (!pelicula) return res.status(404).json({ error: 'Película no encontrada' });
    const { titulo, anio, genero, estrellas, descripcion, imagen, etiquetas } = req.body;
    if (titulo !== undefined) pelicula.titulo = titulo;
    if (anio !== undefined) pelicula.anio = anio;
    if (genero !== undefined) pelicula.genero = genero;
    if (estrellas !== undefined) pelicula.estrellas = estrellas;
    if (descripcion !== undefined) pelicula.descripcion = descripcion;
    if (imagen !== undefined) pelicula.imagen = imagen;
    if (etiquetas !== undefined) pelicula.etiquetas = etiquetas;
    res.json(pelicula);
});

// DELETE /peliculas/:id
router.delete('/:id', (req, res) => {
    const index = peliculas.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ error: 'Película no encontrada' });
    const eliminada = peliculas.splice(index, 1)[0];
    res.json({ mensaje: 'Película eliminada', pelicula: eliminada });
});

module.exports = router;