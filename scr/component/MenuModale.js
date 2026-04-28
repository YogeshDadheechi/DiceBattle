import { StyleSheet, Text, View } from 'react-native'
import React, { useCallback } from 'react'
import Modal from 'react-native-modal';
import { useDispatch } from 'react-redux';
import { playSound } from '../helpers/SoundUtility';
import { goBack } from '../helpers/NavigationUtil';
import LinearGradient from 'react-native-linear-gradient';
import GradientButton from './GradientButton';
import { resetGame } from '../redux/reducers/gameSlice';

const MenuModale = ({ visible, onPressHide }) => {
    const dispatch = useDispatch();
    const handleNewGame = useCallback(() => {
        dispatch(resetGame());
        playSound('start-game');
        onPressHide();
    }, [dispatch, onPressHide]);

    const handleBack = useCallback(() => {
        goBack();
    }, [])
    return (
        <Modal
            style={styles.bottomView}
            isVisible={visible}
            backdropColor='black'
            backdropOpacity={0.8}
            onBackButtonPress={onPressHide}
            onBackdropPress={onPressHide}
            animationIn={'zoomIn'}
            animationOut={'zoomOut'} >
            <View style={styles.modaleContainer}>
                <LinearGradient
                    colors={['#0f0c29', '#302b63', '#44223e']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.grandient}
                >
                    <View style={styles.subView}>
                        <GradientButton title={'RESUME'} onPress={onPressHide} />
                        <GradientButton title={'NEW GAME'} onPress={handleNewGame} />
                        <GradientButton title={'HOME'} onPress={handleBack} />
                    </View>
                </LinearGradient>
            </View>

        </Modal>
    )
}

export default MenuModale

const styles = StyleSheet.create({
    bottomView: {
        justifyContent: 'center',
        with: '95%',
        alignSelf: 'center'
    },
    subView: {
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        width: '100%'
    },
    grandient: {
        borderRadius: 20,
        overflow: 'hidden',
        width: '96%',
        padding: 20,
        paddingVertical: 40,
        justifyContent: 'center',
        alignSelf: 'center',
        borderWidth: 2,
        borderColor: 'gold',
    },
    modaleContainer: {
        width: '100%',
        justifyContent: 'center',
        alignSelf: 'center',
    }

})