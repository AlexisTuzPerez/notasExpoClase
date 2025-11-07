
import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { NotesContext } from '../contexts/contextoNotas';

export default function anadirNota() {
    const router = useRouter();
    const { handleAddNote } = useContext(NotesContext);

    const [nuevaNota, setNuevaNota] = useState("");


    const addNote = () => {
        if (nuevaNota.trim()) {
            handleAddNote(nuevaNota);
            router.back();
        }
    }

      
    return (

        <>
     
            <View className="flex-1 items-center  bg-black">
                <Text className="text-3xl font-bold text-blue-500"> Qué tienes que hacer?</Text>

                <TextInput className="bg-white m-2 p-4 rounded-lg w-11/12 flex-row items-center " 
                            multiline 
                            numberOfLines={4}
                            onChangeText={setNuevaNota}
                            value={nuevaNota}
                        ></TextInput>

                <Pressable className="bg-blue-500 rounded-full p-4 m-4  mb-8 mr-8 "
                    onPress={() => addNote()}>
                    <Text className="text-white text-xl font-bold">Añadir nota</Text>
                </Pressable>
            </View>

           </>

     
    )
}