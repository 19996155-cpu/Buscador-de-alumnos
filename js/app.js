let alumnos = [
    { nombre: "Ana", nota: 9 },
    { nombre: "Luis", nota: 8 },
    { nombre: "María", nota: 10 }
];
let alumnoEncontrado = alumnos.find(alumno => alumno.nombre === "Luis");
console.log("La nota de Luis es:", alumnoEncontrado.nota); 