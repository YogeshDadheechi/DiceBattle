import { Animated, Easing, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectCurrentPlayerChance, selectDiceNo, selectDiceRolled } from '../redux/reducers/gameSelectors';
import { BackgroundImage } from '../helpers/GetIcon';
import LinearGradient from 'react-native-linear-gradient';
import LottieView from 'lottie-react-native';
import LeftArrow from '../svgFile/LeftArrow';
import Location from '../svgFile/Location';
import { playSound } from '../helpers/SoundUtility';
import { enableCellSelection, enablePileSelection, updateDiceNo, updatePlayerChance } from '../redux/reducers/gameSlice';

const Dic = React.memo(({ data, rotate, player, colors }) => {

  const dispatch = useDispatch();
  const currentPlayerChance = useSelector(selectCurrentPlayerChance);
  const isDiceRolled = useSelector(selectDiceRolled);
  const diceNo = useSelector(selectDiceNo);
  const playerPieces = useSelector(state => state.game[`player${currentPlayerChance}`]);
  const pils = BackgroundImage.GetImage(colors);
  const diceIcon = BackgroundImage.GetImage(diceNo);
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

  const arrowAnim = useRef(new Animated.Value(0)).current;
  const [diceRolling, setDiceRolling] = useState(false);
  useEffect(() => {
    const animateArrow = () => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(arrowAnim, {
            toValue: 10,
            duration: 600,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true
          }),
          Animated.timing(arrowAnim, {
            toValue: -10,
            duration: 500,
            easing: Easing.out(Easing.ease),

            useNativeDriver: true
          })
        ])
      ).start();
    };

    animateArrow();
  }, [currentPlayerChance, isDiceRolled]);

  const handleDicePress = async () => {
    const newDicNo = Math.floor(Math.random() * 6) + 1;
    // const newDicNo = 6
    playSound('dice_Roll');
    setDiceRolling(true);
    await delay(80);

    dispatch(updateDiceNo({ diceNo: newDicNo }));
    setDiceRolling(false);

    const isAnyPieceLive = data?.findIndex(i => i.pos != 0 && i.pos != 57);
    const isAnyPieceLoked = data?.findIndex(i => i.pos == 0);

    if (isAnyPieceLive == -1) {
      if (newDicNo == 6) {
        dispatch(enablePileSelection({ playerNo: player }));
      } else {
        let chancePlayer = player + 1;
        if (chancePlayer > 4) {
          chancePlayer = 1;
        }
        await delay(60);
        dispatch(updatePlayerChance({ chancePlayer: chancePlayer }));
      }
    } else {
      const canMove = playerPieces.some(
        pile => pile.travelCount + newDicNo <= 57 && pile.pos != 0,
      );
      if (
        (!canMove && newDicNo == 6 && isAnyPieceLoked == -1) ||
        (!canMove && newDicNo != 6 && isAnyPieceLoked != -1) ||
        (!canMove && newDicNo != 6 && isAnyPieceLoked == -1)
      ) {
        let chancePlayer = player + 1;
        if (chancePlayer > 4) {
          chancePlayer = 1;
        }
        await delay(60);
        dispatch(updatePlayerChance({
          chancePlayer: chancePlayer
        }));
        return;
      }

      if (newDicNo == 6) {
        dispatch(enablePileSelection({ playerNo: player }))
      }
      dispatch(enableCellSelection({ playerNo: player }))
    }
  };



  return <View style={[styles.flexRow, { transform: [{ scaleX: rotate ? -1 : 1 }] }]} >

    <View style={styles.border1}>
      <View
        style={styles.liner}>
        <View style={styles.pilscontainer}>
          <Location color={colors} color2={'#fff'} />
        </View>
      </View>
    </View>
    <View style={styles.border2}>
      <View
        style={styles.diceGredi}>
        <View style={styles.dicecontainer}>
          {currentPlayerChance == player ? (
            <>
              {diceRolling ? null : (
                <TouchableOpacity
                  disabled={isDiceRolled}
                  activeOpacity={0.4}
                  onPress={handleDicePress} >
                  <Image source={diceIcon} style={styles.dice} resizeMode='contain' />
                </TouchableOpacity>
              )}
            </>
          ) : null}

        </View>
      </View>
    </View>

    {currentPlayerChance === player && !isDiceRolled ? (
      <Animated.View style={[{ transform: [{ translateX: arrowAnim }] }]}>
        <LeftArrow />
      </Animated.View>
    ) : null}

    {currentPlayerChance === player && diceRolling ? (
      <LottieView
        source={require('../assets/lottiimg/dice_Roll.json')}
        style={styles.rollinD}
        autoPlay={true}
        loop={true}
        cacheComposition={true}
      />
    ) : null}
  </View>
})

export default Dic

const styles = StyleSheet.create({

  pilesimg: {
    width: 35,
    height: 35,
    alignSelf: 'center',
  },
  dicecontainer: {
    width: 55,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#e8c0c1',
    borderWidth: 2,
    borderRadius: 5,
    paddingHorizontal: 8
  },
  pilscontainer: {
    paddingHorizontal: 3,
    paddingVertical: 0
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // width: '100%',
  },
  liner: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 3,
    // borderRadius: 5,
    padding: 1,
    borderRightWidth: 0,
    borderColor: '#f0ce2c'
  },
  dice: {
    height: 45,
    width: 45
  },
  rollinD: {
    position: 'absolute',
    height: 70,
    width: 70,
    top: -25,
    right: 35,
    zIndex: 99
  },
  diceGredi: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 3,
    borderLeftWidth: 3,
    borderColor: '#f0ce2c'
  },
  border1: {

    borderWidth: 3,
    borderRightWidth: 0,
    borderColor: '#f0ce2c'
  },
  border2: {
    borderWidth: 3,
    borderLeftWidth: 3,
    borderColor: '#aac8ab',
    borderRadius: 10,
    backgroundColor: '#aac8ab'
  },
})