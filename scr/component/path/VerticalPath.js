import { StyleSheet, Text, View } from 'react-native'
import React, { memo, useMemo } from 'react'
import Cell from './Cell'

const VerticalPath = ({ cells, color }) => {
    const groupedCells = useMemo(() => {
        const group = []
        for (let i = 0; i < cells.length; i += 3) {
            group.push(cells.slice(i, i + 3))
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

                        {group.map((id ,index)=> (
                            <Cell key={`cell-${id}`} cell={true} id={id} color={color} />
                        ))}
                    </View>
                ))}
            </View>
        </View>
    )
}

export default memo(VerticalPath)

const styles = StyleSheet.create({
    main: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        width: '20%',
    },
    container: {
        flexDirection: 'column',
        height: '100%',
        width: '100%'
    },

    grouCell: {
        flexDirection: 'row',
        height: '16.7%',
        width: '33.3%'
    },


})