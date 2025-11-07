


import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { ListIcon } from '../components/Icons';
import "../global.css";

export default function Index() {
    const router = useRouter();
    return (
        <View className="flex-1 items-center justify-center bg-black">
            <Text className="text-3xl font-bold text-blue-500">
                Bienvenidos a nuestra app!!
            </Text>
            <Text className="text-white text-lg my-4 font-bold">
                Tus notas en cualquier lugar!
            </Text>
            <ListIcon color="#2196F3" size={24} />
            <Pressable 
                className="bg-blue-500 px-12 py-2 rounded-2xl mt-4 active:opacity-70"
                onPress={() => {router.push('/notas')}}
            >
                <Text className="text-white my-4 font-bold text-md">Iniciar </Text>
            </Pressable>
        </View>
    );
}

