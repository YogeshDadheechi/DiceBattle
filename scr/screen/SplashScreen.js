import { View, Text, Button, Animated, Image, StyleSheet, ActivityIndicator } from 'react-native';
import React, { useEffect, useState } from 'react';
import Wrapper from '../component/Wrapper';
import { deviceHeight, deviceWidth } from '../constant/Scaling';
import { prepareNavigation, resetAndNavigate } from '../helpers/NavigationUtil';

const SplashScreen = ({ navigation }) => {
  const [isStop] = useState(false);
  const scale = new Animated.Value(1)

  useEffect(() => {
    prepareNavigation();
    setTimeout(() => {
      resetAndNavigate('HomeScreen');

    }, 2000)
  }, [])
  useEffect(() => {
    const breathingAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true
        }),
      ])
    )
    if (!isStop) {
      breathingAnimation.start();
    }
    return () => {
      breathingAnimation.stop();
    }
  }, [isStop])
  return (
    <Wrapper>
      <Animated.View style={[style.imgcontainer,{transform:[{scale}]}]} >
        <Image source={require('../assets/images/logo.png')} />
      </Animated.View>
      <ActivityIndicator size={'small'}color={'#fff'}/>
    </Wrapper>
  );
};
const style = StyleSheet.create({
  imgcontainer: {
    width: deviceWidth * .7,
    height: deviceHeight * .6,
    justifyContent: 'center',
    alignItems: 'center'
  }
})
export default SplashScreen;
