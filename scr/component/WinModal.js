import { StyleSheet, Text, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { playSound } from '../helpers/SoundUtility';
import { goBack } from '../helpers/NavigationUtil';
import LinearGradient from 'react-native-linear-gradient';
import GradientButton from './GradientButton';
import { useDispatch } from 'react-redux';
import Modal from 'react-native-modal';
import LottieView from 'lottie-react-native';
import { announceWinner, resetGame } from '../redux/reducers/gameSlice';
import { colors } from './Colors';
import Location from '../svgFile/Location';

const WinModal = ({ winner }) => {
    const dispatch = useDispatch();
    const [visible, setVisible] = useState(!!winner);

    useEffect(() => {
        setVisible(!!winner);
    }, [winner])
    const handleNewGame = useCallback(() => {
        dispatch(resetGame());
        dispatch(announceWinner(null));
        playSound('game-start')
    })
    const handleHome = useCallback(() => {
        dispatch(resetGame());
        dispatch(announceWinner(null));
        resetAndNavigate('HomeScreen');

    })

    return (
        <Modal
            style={styles.bottomView}
            isVisible={visible}
            backdropColor='black'
            backdropOpacity={0.8}
            // onBackButtonPress={onPressHide}
            // onBackdropPress={onPressHide}
            animationIn={'zoomIn'}
            animationOut={'zoomOut'} >
            <View style={styles.modaleContainer}>
                <LinearGradient
                    colors={['#0f0c29', '#302b63', '#44223e']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.grandient}>
                    <View>
                        <View style={styles.pile}>
                            <Location  />
                        </View>

                        <Text style={styles.conText}>
                            😜 Congratulations {winner}!
                        </Text>
                        <LottieView
                            source={require('../assets/lottiimg/win.json')}
                            style={styles.trofyA}
                            autoPlay={true}
                            loop={true}
                        />
                        <LottieView
                            source={require('../assets/lottiimg/frem.json')}
                            style={styles.framA}
                            autoPlay={true}
                            loop={true}
                        />

                        <GradientButton title={'NEW GAME'} onPress={handleNewGame} />
                        <GradientButton title={'HOME'} onPress={handleHome} />
                    </View>
                </LinearGradient>
                <LottieView
                    source={require('../assets/lottiimg/girlW.json')}
                    style={styles.girlA}
                    autoPlay={true}
                    loop={true}
                />
            </View>

        </Modal>
    )
}

export default WinModal

const styles = StyleSheet.create({
    modal: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    grandient: {
        borderRadius: 20,
        overflow: 'hidden',
        width: '96%',
        padding: 20,
        paddingVertical: 10,
        justifyContent: 'center',
        alignSelf: 'center',
        borderWidth: 2,
        borderColor: 'gold',

    },
    modaleContainer: {
        width: '100%',
        justifyContent: 'center',
        alignSelf: 'center',
    },
    pile: {
        width: 90,
        height: 40,
        alignSelf: 'center'
    },
    conText: {
        margin: 10,
        fontSize: 18,
        color: '#fff',
        textAlign: 'center'
    },
    trofyA: {
        width: 200,
        height: 200,
        margin: 20,
        alignSelf: 'center'

    },
    framA: {
        width: 500,
        height: 200,
        zIndex: -1,
        position: 'absolute',

    },
    girlA: {
        width: 200,
        height: 300,
        zIndex: 99,
        position: 'absolute',
        bottom: -110,
        right: -70
    }
})