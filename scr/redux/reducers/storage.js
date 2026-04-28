import MMKVStorage from "react-native-mmkv-storage";

const MMKV = new MMKVStorage.Loader().initialize();

const reduxStorage = {
  setItem: async (key, value) => {
    await MMKV.setStringAsync(key, value);
    return true;
  },
  getItem: async (key) => {
    const value = await MMKV.getStringAsync(key);
    return value;
  },
  removeItem: async (key) => {
    await MMKV.removeItem(key);
    return true;
  }
};

export default reduxStorage;
