import { View, Text, StyleSheet, TouchableOpacity, Image, Animated } from 'react-native'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import Wrapper from '../component/Wrapper'
import { deviceHeight, deviceWidth } from '../constant/Scaling'
import { playSound } from '../helpers/SoundUtility'
import MenuModale from '../component/MenuModale'
import { useIsFocused } from '@react-navigation/native'
import { selectDiceTouch, selectPlayer1, selectPlayer2, selectPlayer3, selectPlayer4 } from '../redux/reducers/gameSelectors'
import { useSelector } from 'react-redux'
import WinModal from '../component/WinModal'
import Dic from '../component/Dic'
import { colors } from '../component/Colors'
import Poket from '../component/Poket'
import VerticalPath from '../component/path/VerticalPath'
import { Plot1Data, Plot2Data, Plot3Data, Plot4Data } from '../helpers/PlotData'
import HorizontalPath from '../component/path/HorizontalPath'
import FourTriangles from '../component/FourTriangles'

const LoduBordScreen = () => {

  const player1 = useSelector(selectPlayer1);
  const player2 = useSelector(selectPlayer2);
  const player3 = useSelector(selectPlayer3);
  const player4 = useSelector(selectPlayer4);
  const isDiceTouch = useSelector(selectDiceTouch);
  const winner = useSelector((state) => state.game.winner);
  const isFocused = useIsFocused();
  const opacity = useRef(new Animated.Value(1)).current;
  const [menuvisible, setMenuVisible] = useState(false);
  const [showStartImg, setShowStartImg] = useState(false);

  const handleMenuPress = useCallback(() => {
    playSound('');
    setMenuVisible(true);
  }, []);

  useEffect(() => {
    if (isFocused) {
      setShowStartImg(true);
      const blink = Animated.loop(
        Animated.sequence([
          Animated.timing(opacity, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true
          }),
          Animated.timing(opacity, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true
          })
        ])
      );
      blink.start();

      const timeout = setTimeout(() => {
        blink.stop(); // stops looping
        setShowStartImg(false);

      }, 2500);

      return () => clearTimeout(timeout);
    }
  }, [isFocused, opacity]);


  return (
    <Wrapper>
      <TouchableOpacity style={styles.menu} onPress={handleMenuPress}>
        <Image source={require('../assets/images/menu.png')} style={styles.menuimg} />
      </TouchableOpacity>

      <View style={styles.container}>
        <View style={styles.flexRow} pointerEvents={isDiceTouch ? 'none' : 'auto'}>
          <Dic colors={colors.green} player={2} data={player2} />
          <Dic colors={colors.yellow} player={3} rotate data={player3} />

        </View>

        <View style={styles.ludoBoard}>
          <View style={styles.plotContainer}>
            <Poket color={colors.green} player={2} data={player2} />
            <VerticalPath color={colors.yellow} cells={Plot2Data} />
            <Poket color={colors.yellow} player={3} data={player3} />
          </View>
          <View style={styles.pathContainer}>
            <HorizontalPath color={colors.green} cells={Plot1Data} />
            <FourTriangles  player1={player1} player2={player2} player3={player3} player4={player4} />

            <HorizontalPath color={colors.blue} cells={Plot3Data} />
          </View>
          <View style={styles.plotContainer}>
            <Poket color={colors.red} player={1} data={player1} />

            <VerticalPath color={colors.red} cells={Plot4Data}
            />

            <Poket color={colors.blue} player={4} data={player4} />
          </View>

        </View>


        <View style={styles.flexRow} pointerEvents={isDiceTouch ? 'none' : 'auto'}>
          <Dic colors={colors.red} player={1} data={player1} />
          <Dic colors={colors.blue} player={4} rotate data={player4} />

        </View>
      </View>

      {showStartImg && (
        <Animated.Image
          source={require('../assets/images/start.png')}
          style={[styles.animatedStartImage, { opacity }]}
        />
      )}

      {menuvisible && (
        <MenuModale
          onPressHide={() => setMenuVisible(false)}
          visible={menuvisible}
          style={{
            width: deviceWidth * 0.9,
            height: deviceHeight * 0.6,
            position: 'absolute',
          }}
        />
      )}

      {winner !== null && <WinModal winner={winner} />}
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  menu: {
    position: 'absolute',
    top: 10,
    left: 10,
  },
  menuimg: {
    height: 30,
    width: 30,
  },
  animatedStartImage: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginTop: 50,
    position: 'absolute'
  },
  container: {
    width: deviceWidth,
    height: deviceHeight * .6,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    flex: 1

  },
  ludoBoard: {
    width: '100%',
    height: '50%',
    justifyContent: 'center',
    alignItems: 'center'
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },

  plotContainer: {
    width: '100%',
    height: "40%",
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: '#ccc'
  },
  pathContainer: {
    width: '100%',
    height: '20%',
    justifyContent: 'space-between',
    flexDirection: 'row',
    backgroundColor: '#1e5162'
  },




});

export default LoduBordScreen;
