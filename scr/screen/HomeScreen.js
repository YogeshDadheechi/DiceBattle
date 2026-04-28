import { Image, StyleSheet, View, Text, Animated, Pressable } from 'react-native';
import React, { useCallback, useEffect, useRef } from 'react';
import Wrapper from '../component/Wrapper';
import { deviceHeight, deviceWidth } from '../constant/Scaling';
import GradientButton from '../component/GradientButton';
import LottieView from 'lottie-react-native';
import { playSound } from '../helpers/SoundUtility';
import SoundPlayer from 'react-native-sound-player';
import { navigate } from '../helpers/NavigationUtil';
import { useIsFocused } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { selectCurrentPositions } from '../redux/reducers/gameSelectors';
import { resetGame } from '../redux/reducers/gameSlice';

const HomeScreen = () => {
  const dispatch = useDispatch()
  const currentPosition = useSelector(selectCurrentPositions);
  const widthAnim = useRef(new Animated.Value(-deviceWidth)).current;
  const scalexXAnim = useRef(new Animated.Value(-1)).current;
  const isFocused = useIsFocused();
  useEffect(() => {
    const loopAnimation = () => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(widthAnim, {
              toValue: deviceWidth * 0.02,
              duration: 2000,
              useNativeDriver: true
            }),
            Animated.timing(scalexXAnim, {
              toValue: -1,
              duration: 0,
              useNativeDriver: true
            })
          ]),
          Animated.delay(3000),
          Animated.parallel([
            Animated.timing(widthAnim, {
              toValue: deviceWidth * 2,
              duration: 8000,
              useNativeDriver: true
            }),
            Animated.timing(scalexXAnim, {
              toValue: -1,
              duration: 0,
              useNativeDriver: true
            })
          ]),
          Animated.parallel([
            Animated.timing(widthAnim, {
              toValue: deviceWidth * 0.05,
              duration: 3000,
              useNativeDriver: true
            }),
            Animated.timing(scalexXAnim, {
              toValue: 1,
              duration: 0,
              useNativeDriver: true
            })
          ]),
          Animated.delay(3000),
          Animated.parallel([Animated.parallel([
            Animated.timing(widthAnim, {
              toValue: -deviceWidth * 2,
              duration: 3000,
              useNativeDriver: true
            }),
            Animated.timing(scalexXAnim, {
              toValue: 1,
              duration: 0,
              useNativeDriver: true
            })
          ]),
          ])
        ])
      ).start()
    };777777777740

    const cleanupAnim = () => {
      Animated.timing(widthAnim).stop();
      Animated.timing(scalexXAnim).stop();
    };
    loopAnimation();
    return cleanupAnim;
  }, [widthAnim, scalexXAnim])
  useEffect(() => {
    if (isFocused) {
      playSound('home')
    }
  }, [isFocused]);

  const renderButton = useCallback((title, onPress) => <GradientButton title={title} onPress={onPress} />, []
  );
  const startGame = async (isNew = false) => {
    if (isNew) {
      dispatch(resetGame());
    }
    SoundPlayer.stop();
    navigate('LoduBordScreen');
    playSound('game-start')
  }
  const handleNewGame = useCallback(() => {
    startGame(true)
  }, []);

  const handleResume = useCallback(() => {
    startGame()
  }, []);


  return (
    <Wrapper customstyle={styles.main}>
      <View>
        <Image source={require('../assets/images/logo.png')} />
      </View>
      {currentPosition.length !== 0 && renderButton('Resume', handleResume)}
      {renderButton('New Game', handleNewGame)}
      {renderButton('vs cpu', handleNewGame)}
      {renderButton('2 vs 2', handleNewGame)}

      <Animated.View style={[{ transform: [{ translateX: widthAnim }, { scaleX: scalexXAnim }] }]}>
        <Pressable
          onPress={() => {
            const random = Math.floor(Math.random() * 3) + 1;
            playSound(`girl${random}`);
          }}
        >
          <LottieView
            source={require('../assets/lottiimg/witch.json')}
            style={styles.lottimg}
            autoPlay={true}
            loop={true}
          />

        </Pressable>
      </Animated.View>
      <Text style={styles.madeby}>
        Made By - Gangadhar
      </Text>
    </Wrapper>
  );
};
const styles = StyleSheet.create({
  main: {
    justifyContent: 'flex-start',

  },
  imgcontainer: {
    width: deviceWidth * .7,
    height: deviceHeight * .6,
    justifyContent: 'center',
    alignItems: 'center'
  },
  madeby: {
    fontSize: 18,
    color: '#fff',
    position: 'absolute',
    bottom: 80
  },
  lottimg: {
    width: 200, height: 200
  }
})
export default HomeScreen;
