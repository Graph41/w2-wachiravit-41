import {View, Text, Image, TouchableOpacity} from"react-native"
import { FontAwesome6 } from "@expo/vector-icons"
import { useState } from "react"

type PostProps = {
    username : string,
    caption:string,
    image? :string
}
export function Post({username, caption, image}:PostProps){

    const [Like, setLike] = useState(0)

    return(
        <View style={{backgroundColor:"skyblue", padding:15, borderRadius:18}}>
            <Text style={{fontSize:18, fontWeight:"600"}}>{username}</Text>
            <Text>{caption}</Text>
            {
                image && <Image source={{uri: image}} style={{width:"100%", height:200}}/>
            }
            
            <TouchableOpacity onPress={() => setLike(Like + 1)}>
              <FontAwesome6 name="heart" size={20} color="red"/>  
            </TouchableOpacity>
            <Text>{Like}</Text>
        </View>
    )
}