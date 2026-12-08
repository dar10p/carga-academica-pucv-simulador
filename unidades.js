"use strict";
// Facultades y unidades académicas de la PUCV, según pucv.cl (Pregrado → Facultades)
// y estudiantespucv.cl (Unidades académicas), consultados en diciembre de 2026.
// Si falta una unidad, el selector ofrece "Otra" con texto libre.
const PUCVUnidades = [
  { facultad: "Facultad de Arquitectura y Urbanismo", unidades: [
    "Escuela de Arquitectura y Diseño", "Instituto de Arte"] },
  { facultad: "Facultad de Ciencias", unidades: [
    "Escuela de Kinesiología", "Carrera de Tecnología Médica", "Programa de Bachillerato en Ciencias",
    "Instituto de Biología", "Instituto de Estadística", "Instituto de Física",
    "Instituto de Matemáticas", "Instituto de Química"] },
  { facultad: "Facultad de Ciencias Agronómicas y de los Alimentos", unidades: [
    "Escuela de Agronomía", "Escuela de Alimentos"] },
  { facultad: "Facultad de Ciencias del Mar y Geografía", unidades: [
    "Escuela de Ciencias del Mar", "Instituto de Geografía"] },
  { facultad: "Facultad de Ciencias Económicas y Administrativas", unidades: [
    "Escuela de Comercio", "Escuela de Negocios y Economía", "Escuela de Periodismo", "Escuela de Trabajo Social"] },
  { facultad: "Facultad de Derecho", unidades: [
    "Escuela de Derecho"] },
  { facultad: "Facultad de Filosofía y Educación", unidades: [
    "Escuela de Educación Física", "Escuela de Pedagogía", "Escuela de Psicología",
    "Instituto de Filosofía", "Instituto de Historia", "Instituto de Literatura y Ciencias del Lenguaje",
    "Instituto de Música"] },
  { facultad: "Facultad de Ingeniería", unidades: [
    "Escuela de Ingeniería Bioquímica", "Escuela de Ingeniería Civil",
    "Escuela de Ingeniería de Construcción y Transporte", "Escuela de Ingeniería Eléctrica",
    "Escuela de Ingeniería Industrial", "Escuela de Ingeniería Informática",
    "Escuela de Ingeniería Mecánica", "Escuela de Ingeniería Química"] },
  { facultad: "Facultad Eclesiástica de Teología", unidades: [
    "Instituto de Estudios Religiosos"] },
];
if (typeof module !== "undefined") module.exports = PUCVUnidades;
