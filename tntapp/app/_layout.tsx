import { Stack } from "expo-router";

//Se utiliza el componente Stack, el cual funciona como un estilo de pila, donde el navegador tiene el concepto de pila
//con la utilizacion del componente, adopta las navegacion conforme a la estructura y jeraquizacion de los archivos

export default function RootLayout(){
  return (<Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false, title: "Inicio", }}
    
      />
      <Stack.Screen
        name="categorias/bebida/[id]"
        options={{ headerShown: true, title: "Digital Epicurean", }}
    
      />
    </Stack>)
}