import { Animated, Easing, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { memo, useCallback, useEffect, useMemo, useRef } from 'react'
import { useSelector } from 'react-redux';
import { selectCellSelection, selectDiceNo, selectPocketPileSelection } from '../redux/reducers/gameSelectors';
import Location from '../svgFile/Location';


const Piles = ({ cell, pieceId, color, player, onPress }) => {
  const rotation = useRef(new Animated.Value(0)).current;
  const currentPlayerPileSelection = useSelector(selectPocketPileSelection);
  const currentPlayerCellSelection = useSelector(selectCellSelection);
  const diceNo = useSelector(selectDiceNo);
  const playerPieces = useSelector(state => state.game[`player${player}`]);

  const isPileEnabled = useMemo(
    () => player === currentPlayerPileSelection,
    [player, currentPlayerPileSelection],
  );
  const isCellEnabled = useMemo(
    () => player === currentPlayerCellSelection,
    [player, currentPlayerCellSelection],
  );

  const isForwardable = useCallback(() => {
    const piece = playerPieces?.find(item => item.id === pieceId);

    return piece && piece.travelCount + diceNo <= 57;

  }, [playerPieces, pieceId, diceNo]);

  useEffect(() => {
    const rotateAnime = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1, duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true
      })
    )
    rotateAnime.start();
    return () => rotateAnime.stop();
  }, [])

  const rotateInterpol = useMemo(
    () =>
      rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg']
      }),
    [rotation],
  )


  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={.5}
      onPress={onPress}
      disabled={!(cell ? isCellEnabled && isForwardable() : isPileEnabled)}
    >

      {(cell ? (isCellEnabled && isForwardable()) : isPileEnabled) && (
        <View style={styles.dasCriclContainer}>
          <Animated.View style={[styles.dasCricle, { transform: [{ rotate: rotateInterpol }] }]} />
        </View>
      )}

      <View style={styles.hollowCricle}>
        {/* <Rotate /> */}
      </View>
      <View style={{ position: 'absolute', top: -10 }} >
        <Location color={color} />

      </View>
    </TouchableOpacity>
  )
}

export default memo(Piles)

const styles = StyleSheet.create({

  container: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    flex: 1
  },
  hollowCricle: {
    width: 19,
    height: 19,
    borderColor: '#000',
    position: 'absolute',
    borderRadius: 25,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: -999,
    top: 10

  },
  dasCriclContainer: {
    width: 25,
    height: 25,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 8
  },
  dasCricle: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderStyle: 'dotted',
    borderWidth: 2,
    borderRadius: 200,
    borderColor: '#fff',
    zIndex: 999

  },
})