const fecha = new Date();

const dias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

let diaSemana = dias[fecha.getDay()];
let diaMes = fecha.getDate();
let mes = meses[fecha.getMonth()];
let año = fecha.getFullYear();

let horas = fecha.getHours();
let minutos = fecha.getMinutes();

if (minutos < 10) minutos = "0" + minutos;

let texto = `Hoy es ${diaSemana}, ${diaMes} de ${mes} de ${año}, y son las ${horas}:${minutos} horas.`;

document.getElementById("resultado").textContent = texto;