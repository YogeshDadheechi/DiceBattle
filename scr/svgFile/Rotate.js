import React from 'react';
import { View } from 'react-native';
import { SvgXml } from 'react-native-svg';

const Rotate = ({ size = (30), color = '#fff' }) => {
    const svgname = `
<svg xmlns="http://www.w3.org/2000/svg" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink" width="512" height="512" x="0" y="0" viewBox="0 0 64 64" style="enable-background:new 0 0 512 512" xml:space="preserve" class=""><g><circle cx="32" cy="7.944" r="5.944" fill=${color} opacity="1" data-original="#000000" class=""></circle><circle cx="32" cy="56.056" r="5.944" fill=${color} opacity="1" data-original="#000000" class=""></circle><circle cx="56.056" cy="32" r="5.944" fill=${color} opacity="1" data-original="#000000" class=""></circle><circle cx="7.944" cy="32" r="5.944" fill=${color} opacity="1" data-original="#000000" class=""></circle><path d="M54.954 14.99a5.902 5.902 0 0 0-1.741-4.203c-1.122-1.123-2.615-1.741-4.203-1.741s-3.081.618-4.203 1.741c-1.123 1.123-1.741 2.615-1.741 4.203s.618 3.081 1.741 4.203c1.122 1.123 2.615 1.741 4.203 1.741s3.081-.618 4.203-1.741a5.904 5.904 0 0 0 1.741-4.203zM9.046 49.01c0 1.588.618 3.081 1.741 4.203 1.122 1.123 2.615 1.741 4.203 1.741s3.081-.618 4.203-1.741c1.123-1.123 1.741-2.615 1.741-4.203s-.618-3.081-1.741-4.203c-1.122-1.123-2.615-1.741-4.203-1.741s-3.081.618-4.203 1.741a5.906 5.906 0 0 0-1.741 4.204zM49.01 43.065a5.902 5.902 0 0 0-4.203 1.741c-1.123 1.123-1.741 2.615-1.741 4.203s.618 3.081 1.741 4.203c1.122 1.123 2.615 1.741 4.203 1.741s3.081-.618 4.203-1.741c1.123-1.123 1.741-2.615 1.741-4.203s-.618-3.081-1.741-4.203a5.902 5.902 0 0 0-4.203-1.741zM14.99 20.935a5.902 5.902 0 0 0 4.203-1.741c1.123-1.123 1.741-2.615 1.741-4.203s-.618-3.081-1.741-4.203c-1.122-1.123-2.615-1.741-4.203-1.741s-3.081.618-4.203 1.741c-1.123 1.123-1.741 2.616-1.741 4.204s.618 3.081 1.741 4.203a5.904 5.904 0 0 0 4.203 1.741z" fill=${color} opacity="1" data-original="#000000" class=""></path></g></svg>`;
    return (
        <View >
            <SvgXml xml={svgname} width={size} height={size} />
        </View>
    );
};


export default Rotate;
