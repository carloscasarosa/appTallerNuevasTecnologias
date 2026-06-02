

export type Categoria = {
  id: string;
  nombre: string;
  color: string;
  icon:string;
};

export const categorias: Categoria[] = [
  { id: "bebidas", nombre: "Bebidas", color: "#576572", icon: "wine" },
  { id: "lacteos", nombre: "Lácteos",color: "#13800d", icon: "water" },
  { id: "snacks", nombre: "Snacks",color: "#054258", icon: "fast-food-outline" },
  { id: "desayunos", nombre: "Desayunos",color: "#b45b1b", icon: "cafe-outline" },
  { id: "postres", nombre: "Postres",color: "#650505", icon: "ice-cream-outline" },
  { id: "chocolates", nombre: "Chocolates",color: "#74044b", icon: "nutrition-outline" },
  { id: "galletas-y-tortas", nombre: "Galletas y Tortas",color: "#750505", icon: "pizza-outline" },
  { id: "cereales-y-papas", nombre: "Cereales y Papas",color: "#65ca0c", icon: "leaf-outline" },
  { id: "comidas", nombre: "Comidas",color: "#84bd90", icon: "restaurant-outline" },
  { id: "alimentos-vegetales", nombre: "Alimentos Vegetales",color: "#343b42", icon: "leaf-outline" },
];
