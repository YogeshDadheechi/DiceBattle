import { StyleSheet, Text, View } from 'react-native'
import React, { memo, useCallback, useMemo } from 'react'
import { colors } from '../Colors'
import { useDispatch, useSelector } from 'react-redux'
import { selectCurrentPositions } from '../../redux/reducers/gameSelectors'
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ArrowSpot, SafeSpots, StarSpots } from '../../helpers/PlotData'
import Piles from '../Piles'
import { handleForwardThunk } from '../../redux/reducers/gameAction'

const Cell = ({ id, color, index }) => {
    const dispatch = useDispatch();
    const plottedPieces = useSelector(selectCurrentPositions);

    const isSafeSpot = useMemo(() => SafeSpots.includes(id), [id]);
    const isStarSpot = useMemo(() => StarSpots.includes(id), [id]);
    const isArrowSpot = useMemo(() => ArrowSpot.includes(id), [id]);

    const piecesAtPosition = useMemo(
        () => plottedPieces.filter(item => item.pos == id),
        [plottedPieces, id],
    );
    const handlePress = useCallback((playerNo, pieceId) => {
            dispatch(handleForwardThunk(playerNo, pieceId, id))
        }, [dispatch, id]
    )

    return (
        <View style={[styles.container, {
            backgroundColor: isSafeSpot ? color : '#fff'
        }]}>

            {isStarSpot &&
                <Ionicons name="star-outline" size={20} color="grey" />
            }

            {isArrowSpot && (
                <Ionicons name="arrow-forward-outline" size={13} color={color}
                    style={{
                        transform: [
                            {
                                rotate:
                                    id === 38
                                        ? '180deg' :
                                        id === 25
                                            ? '90deg' :
                                            id === 51
                                                ? '-90deg' :
                                                '0deg'
                            }]
                    }}
                />

            )}

            {piecesAtPosition?.map((piece, index) => {
                const playerNo =
                    piece.id.slice(0, 1) === 'A'
                        ? 1
                        : piece.id.slice(0, 1) === 'B'
                            ? 2
                            : piece.id.slice(0, 1) === 'C'
                                ? 3
                                : 4;
                const pieceColor =
                    piece.id.slice(0, 1) === 'A'
                        ? colors.red
                        : piece.id.slice(0, 1) === 'B'
                            ? colors.green
                            : piece.id.slice(0, 1) === 'C'
                                ? colors.yellow
                                : colors.blue

                return (
                    <View key={piece.id} style={[styles.piecContainer, {
                        transform: [{
                            scale: piecesAtPosition?.length === 1 ? 1 : 0.7
                        },
                        {
                            translateX:
                                piecesAtPosition.length === 1
                                    ? 0
                                    : index % 2 === 0
                                        ? -6
                                        : 6,
                        },
                        {
                            translateY:
                                piecesAtPosition.length === 1 ? 0 : index < 2 ? -6 : 6,
                        }
                        ]
                    }]}>
                        <Piles
                            cell={true}
                            player={playerNo}
                            pieceId={piece.id}
                            color={pieceColor}
                            onPress={() => handlePress(playerNo, piece.id)}
                        />
                    </View>

                )
            })}
        </View>
    )
}

export default React.memo(Cell)

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        height: '100%',
        borderWidth: .4,
        borderColor: colors.borderColor
    },
    piecContainer: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        zIndex: 99
    },

})