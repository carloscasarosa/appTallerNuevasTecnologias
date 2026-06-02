export type Etiqueta = {
  id: string;
  nombre: string;
  color: string,
  icon ?: string,
};

export const etiquetas: Etiqueta[] = [
{ id: "organico", nombre: "Orgánico", color: "#79d191"},
{ id: "vegano", nombre: "Vegano", color: "#79d191" },
{ id: "vegetariano", nombre: "Vegetariano",color: "#79d191"},
{ id: "sin-gluten", nombre: "Sin Gluten", color: "#79d191"},
{ id: "sin-azucar-agregada", nombre: "Sin Azúcar Agregada",color: "#79d191"},
{ id: "comercio-justo", nombre: "Comercio Justo",color:"#79d191"},
{ id: "sin-lactosa", nombre: "Sin Lactosa",color: "#79d191"},
{ id: "sin-aceite-de-palma", nombre: "Sin Aceite de Palma",color: "#79d191"},
{ id: "alto-en-fibra", nombre: "Alto en Fibra",color: "#79d191"},
{ id: "bajo-en-grasa", nombre: "Bajo en Grasa",color: "#79d191"},
];
