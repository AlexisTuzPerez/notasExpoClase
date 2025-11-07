import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, Text } from 'react-native';
import { NotesProvider } from '../contexts/contextoNotas';

export default function RootLayout() {

    const router = useRouter();
    const goBack = () => {
            router.back();
        }
  return (
    <NotesProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
        headerStyle: { backgroundColor: 'black' },
        headerTintColor: '#fff',
        title: 'Home',
        }}> 

        <Stack.Screen name="notas" options={{ headerTitle: "Notas" }} />
        
        <Stack.Screen name="anadirNota"  options={{ 
          headerTitle: "Añadir Nota", 
          presentation: 'modal',
          headerLeft: () => (<Pressable className="bg-blue-500 px-4 py-4 rounded-2xl  active:opacity-70" onPress={() =>{goBack()}}>
                          <Text className="text-white  font-bold text-md"> x </Text>
                      </Pressable>)
          }} />

      </Stack>
    </NotesProvider>
  )
}


//rnfes para crear un componente