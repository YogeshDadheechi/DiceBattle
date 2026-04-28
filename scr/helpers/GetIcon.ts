import { colors } from '../component/Colors';

interface Image {
    name: string | number;
    image: any;
}

export class BackgroundImage {
    private static images: Array<Image> = [
        { name: 1, image: require('../assets/images/1.png') },
        { name: 2, image: require('../assets/images/2.png') },
        { name: 3, image: require('../assets/images/3.png') },
        { name: 4, image: require('../assets/images/4.png') },
        { name: 5, image: require('../assets/images/5.png') },
        { name: 6, image: require('../assets/images/6.png') },
        // { name: colors.green, image: require('../assets/images/menu.png') },
    ];

    static GetImage = (name: string) => {
        const found = BackgroundImage.images.find(e => e.name === Number(name));
        return found ? found.image : null;
    };
}
