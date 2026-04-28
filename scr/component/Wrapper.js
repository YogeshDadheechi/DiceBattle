import { ImageBackground, SafeAreaView, StyleSheet } from 'react-native';
import React from 'react';
import { deviceHeight, deviceWidth } from '../constant/Scaling';

const Wrapper = ({ children,customstyle }) => {
  return (
    <ImageBackground
      source={require('../assets/images/ludobg.jpg')}
      resizeMode="cover"
      style={[styles.bg,]}
    >
      <SafeAreaView style={[styles.safeAreaView,customstyle]}>
        {children}
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  bg: {
    height: deviceHeight,
    width: deviceWidth,
  },
  safeAreaView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Wrapper;
