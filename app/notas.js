
import { useRouter } from 'expo-router';
import { useContext } from 'react';
import { Pressable, Text, View } from 'react-native';
import { NotesContext } from '../contexts/contextoNotas';

export default function Notas() {
    const router = useRouter();
    const { note, toggleNote } = useContext(NotesContext);

    const addNote = () => {
        console.log('Agregar nueva nota');
        router.push('/anadirNota');
    }

    return (

        <View className="flex-1 items-center  bg-black">
            

                        <Text className="text-3xl font-bold text-blue-500">
                            Notas:
                        </Text>


                        {note && note.map((n) => (

                            <View key={n.id} className="bg-white m-2 p-4 rounded-lg w-11/12 flex-row items-center">
                                <Text className="pl-1.5 pt-1 w-8 h-8 justify-center items-center rounded-full bg-blue-500 text-white mr-4"> {n.id} </Text>
                                <Text className="text-lg font-semibold text-gray-800">{n.title}</Text>
                            </View>

                            

                        ))}



                        <Pressable className="bg-blue-500 rounded-full py-2 pl-4 pr-4 absolute bottom-0 right-0 mb-10 mr-8"
                            onPress={() => addNote()}>
                            <Text className="text-white text-2xl font-bold">+</Text>
                        </Pressable>

        </View>


    );
}