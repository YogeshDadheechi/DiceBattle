import React from 'react';
import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';

const LeftArrow = ({ size = (40), color = '#fff' }) => {
    const svgname = `
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512" x="0" y="0" viewBox="0 0 50 50" style="enable-background:new 0 0 512 512" xml:space="preserve" class=""><g><path fill="#ff9843" d="M5 27.5c-.6 0-1.3-.2-1.8-.7-1-1-1-2.6 0-3.5l12.7-12.7c1-1 2.6-1 3.5 0 1 1 1 2.6 0 3.5L6.8 26.8c-.5.5-1.2.7-1.8.7z" opacity="1" data-original="#ff9843"></path><path fill="#ffcd40" d="M45 27.5H5c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5h40c1.4 0 2.5 1.1 2.5 2.5s-1.1 2.5-2.5 2.5z" opacity="1" data-original="#ffcd40"></path><path fill="#ffcd40" d="M17.7 40.2c-.6 0-1.3-.2-1.8-.7L3.2 26.8c-1-1-1-2.6 0-3.5 1-1 2.6-1 3.5 0L19.4 36c1 1 1 2.6 0 3.5-.4.5-1.1.7-1.7.7z" opacity="1" data-original="#ffcd40"></path></g></svg>
`;
    return (
        <View >
            <SvgXml xml={svgname} width={size} height={size} />
        </View>
    );
};


export default LeftArrow;
