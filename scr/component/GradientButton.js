import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const GradientButton = ({ title, onPress }) => {
    return (
        <View style={styles.main}>
            <TouchableOpacity activeOpacity={0.8} onPress={onPress}
                style={styles.btn}>
                <LinearGradient
                    colors={['#0f0c29', '#302b63', '#44223e']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.btniner}>
                    {title == 'Resume' ? <MaterialCommunityIcons name="play" color={'#ccc'} size={22} />

                        : title == 'New Game' ? <MaterialCommunityIcons name="play-circle-outline" color={'#ccc'} size={22} />
                            : title == 'vs cpu' ? <MaterialCommunityIcons name="play-speed" color={'#ccc'} size={22} />
                            : title == 'Home' ? <MaterialCommunityIcons name="play-speed" color={'#ccc'} size={22} />
                                : <MaterialIcons name="person-4" color={'#ccc'} size={22} />
                    }

                    <Text style={styles.btntext}> {title}</Text>

                </LinearGradient>

            </TouchableOpacity>
        </View>
    )
}

export default GradientButton

const styles = StyleSheet.create({
    main: {

        marginVertical: 10,
        alignItems: 'center'
    },
    btn: {
        borderWidth: 5,
        borderRadius: 10,
        elevation: 5,
        backgroundColor: '#48b9d7',
        // width: 220
    },
    btniner: {
        borderWidth: 5,
        borderRadius: 10,
        elevation: 5,
        backgroundColor: '#fff',
        width: 220,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20
    },
    btntext: {
        color: '#fff',
        fontSize: 26,
        textAlign: 'center',
        marginLeft:10

    }
})