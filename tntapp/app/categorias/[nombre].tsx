import Bebidas from "@/components/Bebidas";
import Menu from "@/components/Menu";
import { useLocalSearchParams} from "expo-router";
import { Fragment } from "react";

type CategoriaParams = {
  nombre: string;
};

export default function Categoria() {
  const { nombre } = useLocalSearchParams<CategoriaParams>();

  return (
    <Fragment> 
      <Menu />
      <Bebidas nombre={nombre} />
  </Fragment> 
)};

