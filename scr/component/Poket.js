import { StyleSheet, Text, View } from 'react-native'
import React, { memo } from 'react'
import Piles from './Piles';
import { unfreezeDice, updatePlayerPieceValue } from '../redux/reducers/gameSlice';
import { startingPoints } from '../helpers/PlotData';
import { useDispatch } from 'react-redux';

const Poket = ({ color, data, player }) => {

  const dispatch = useDispatch();
  const handlePress = async value => {
    let playerNo = value?.id?.slice(0, 1);
    switch (playerNo) {
      case 'A':
        playerNo = 'player1';
        break;
      case 'B':
        playerNo = 'player2';
        break;
      case 'C':
        playerNo = 'player3';
        break;
      default:
        playerNo = 'player4';
        break;
    }
    dispatch(
      updatePlayerPieceValue({
        playerNo: playerNo,
        pieceId: value.id,
        pos: startingPoints[parseInt(playerNo.match(/\d+/)[0], 10) - 1],
        travelCount: 1,
      }),
    )
    
    dispatch(unfreezeDice());
  };

  return (
    <View style={[styles.container, { backgroundColor: color }]} >
      <View style={styles.childFrame}>
        <View style={[styles.flexRow, {}]}>
          <Plot
            pieceNo={0}
            color={color}
            data={data}
            player={player}
            handlePress={handlePress}
          />
          <Plot
            pieceNo={1}
            color={color}
            data={data}
            player={player}
            handlePress={handlePress}
          />
        </View>
        <View style={[styles.flexRow, { marginTop: 10 }]}>
          <Plot
            pieceNo={2}
            color={color}
            data={data}
            player={player}
            handlePress={handlePress}
          />
          <Plot
            pieceNo={3}
            color={color}
            data={data}
            player={player}
            handlePress={handlePress}
          />
        </View>
      </View>
    </View>
  )
};

const Plot = ({ color, player, data, pieceNo, handlePress }) => {
  return (
    <View style={[styles.plot, { backgroundColor: color }]}>
      {data && data[pieceNo]?.pos === 0 && (
        <Piles
          player={player}
          color={color}
          // data={data}
          onPress={() => {
            handlePress(data[pieceNo])
          }}
        />
      )}
    </View>
  )
}

export default memo(Poket)

const styles = StyleSheet.create({
  container: {
    borderWidth: 0.4,
    justifyContent: 'center',
    alignItems: 'center',
    width: '40%',
    height: '100%',
    borderColor: '#000',
  },
  childFrame: {
    width: '80%', // ✅ Thoda bada kiya
    height: '80%',
    backgroundColor: '#fff',
    borderWidth: 0.4,
    borderColor: '#ccc',
    justifyContent: 'center', // ✅ Centering content
  },
  flexRow: {
    flexDirection: 'row',
    justifyContent: 'space-around', // ✅ Changed to space-around for equal gaps
    alignItems: 'center',
    width: '100%',
    height: '50%', // ✅ Adjusted for better spacing
  },
  plot: {
    aspectRatio: 1,     // ✅ Always square
    width: '35%',       // ✅ Slightly bigger to fit perfectly
    backgroundColor: 'green',
    borderRadius: 9999, // ✅ Full circle
    alignItems: 'center',
    justifyContent: 'center',
  },
});
