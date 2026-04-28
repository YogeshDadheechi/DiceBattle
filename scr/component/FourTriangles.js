import { View, Text, StyleSheet } from 'react-native'
import React, { memo, useCallback, useEffect, useMemo, useState, } from 'react'
import { deviceHeight, deviceWidth } from '../constant/Scaling'
import LottieView from 'lottie-react-native'
import { useDispatch, useSelector } from 'react-redux'
import { selectFireworks } from '../redux/reducers/gameSelectors'
import { updateFirework } from '../redux/reducers/gameSlice'
import { colors } from './Colors'
import Piles from './Piles'
import Svg, { LocalSvg, Polygon } from 'react-native-svg'

const FourTriangles = ({ player1, player2, player3, player4, }) => {
    const size = 300;
    const isFirework = useSelector(selectFireworks);
    const [blast, setBlast] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        if (isFirework) {
            setBlast(true);
            const timer = setTimeout(() => {
                setBlast(false);
                dispatch(updateFirework(false));

            }, 5000);
            return () => clearTimeout(timer);

        }
    }, [isFirework, dispatch])

    const playersData = useMemo(
        () => [
            {
                player: player1,
                top: 55,
                left: 15,
                pieceColor: colors.red,
                translate: 'translateX'
            },
            {
                player: player3,
                bottom: 52,
                left: 15,
                pieceColor: colors.yellow,
                translate: 'translateX'
            },
            {
                player: player2,
                top: 20,
                left: -2,
                pieceColor: colors.green,
                translate: 'translateY'
            },
            {
                player: player4,
                top: 55,
                right: 15,
                pieceColor: colors.blue,
                translate: 'translateY'
            },
        ],
        [player1, player2, player3, player4]
    );
    const renderPlayerPieces = useCallback(
        (data, index) => (
            <PlayerPieces
                key={index}
                player={data.player.filter(item => item.travelCount === 57)}
                style={{
                    top: data.top,
                    bottom: data.bottom,
                    left: data.left,
                    right: data.right
                }}
                pieceColor={data.pieceColor}
                translate={data.translate}
            />
        ),
        []
    );

    return (
        <View style={styles.main}>
            {blast && (
                <LottieView
                    source={require('../assets/lottiimg/frem.json')}
                    style={styles.LottieView}
                    autoPlay={true}
                    loop={true}
                />
)}
            <Svg
                height={size} width={size - 5}
            >
                <Polygon
                    points={`0,0 ${size / 2},${size / 2}, ${size},0`}
                    fill={colors.yellow}
                />
                <Polygon
                    points={` ${size},0 ${size}, ${size} ${size / 2},${size / 2}`}
                    fill={colors.blue}
                />
                <Polygon
                    points={`0, ${size} ${size / 2},${size / 2}, ${size},${size}`}
                    fill={colors.red}
                />
                <Polygon
                    points={`0,0 ${size / 2},${size / 2} 0, ${size}`}
                    fill={colors.green}
                />

            </Svg>
            {playersData.map(renderPlayerPieces)}
        </View>
    );
};

const PlayerPieces = React.memo(({ player, style, pieceColor, translate }) => {
    return (
        <View style={[styles.container, style]}>
            {player.map((piece, index) => (
                <View
                    key={piece.id}
                    style={{
                        top: 0,
                        bottom: 0,
                        zIndex: 99,
                        position: 'absolute',
                        transform: [{ scale: 0.5 }, { [translate]: 14 * index }]
                    }}
                >
                    <Piles
                        cell={true}
                        player={player}
                        onPress={() => { }}
                        pieceId={piece.id}
                        color={pieceColor}
                    />

                </View>
            ))}
        </View>
    )
}
);

const styles = StyleSheet.create({
    main: {
        justifyContent: 'center',
        alignItems: 'center',
        height: '100%',
        width: '20%',
        borderWidth: 0.8,
        backgroundColor: '#fff',
        borderColor: '#ccc',
        overflow: 'hidden'
    },
    LottieView: {
        zIndex: 1,
        position: 'absolute',
        height: '100%',
        width: '100%',
    },
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        height: deviceHeight * 0.032,
        width: deviceWidth * 0.063
    },

})
export default memo(FourTriangles)