import { StyleSheet, Text, View } from 'react-native'
import React, { useMemo } from 'react'
import Cell from './Cell'

const HorizontalPath = ({ cells, color }) => {
    const groupedCells = useMemo(() => {
        const group = []
        for (let i = 0; i < cells.length; i += 6) {
            group.push(cells.slice(i, i + 6))
        }
        return group;
    }, [cells])
    return (
        <View style={styles.main}>
            <View style={styles.container}>
                {groupedCells.map((group, grouIndex) => (
                    <View
                        key={`group-${grouIndex}`}
                        style={styles.grouCell}

                    >

                        {group.map(id => (
                            <Cell key={`cell-${id}`} cell={true} id={id} color={color} />
                        ))}
                    </View>
                ))}
            </View>
        </View>
    )
}

export default HorizontalPath

const styles = StyleSheet.create({

    main: {
        flexDirection: 'row',
        alignItems: 'center',
        height: '100%',
        width: '40%',
    },
    container: {
        flexDirection: 'column',
        height: '100%',
        width: '100%'
    },

    grouCell: {
        flexDirection: 'row',
        width: '16.7%',
        height: '33.3%'
    },
})