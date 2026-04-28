import { View, Text } from 'react-native';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import SplashScreen from '../screen/SplashScreen';
import HomeScreen from '../screen/HomeScreen';
import LoduBordScreen from '../screen/LoduBordScreen';
import { navigationRef } from '../helpers/NavigationUtil';

const Stack = createNativeStackNavigator();

const NavigationScreen = () => {
    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator initialRouteName='SplashScreen'
            screenOptions={()=>({
                headerShown: false
            })}
            >
                <Stack.Screen name='SplashScreen' component={SplashScreen} />
                <Stack.Screen name='LoduBordScreen' component={LoduBordScreen} />
                <Stack.Screen name='HomeScreen' component={HomeScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default NavigationScreen;
