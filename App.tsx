/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useCallback, useMemo} from 'react';
import {
  ScrollView,
  StatusBar,
  useColorScheme,
  View,
} from 'react-native';

import {NativeSyntheticEvent} from 'react-native/Libraries/Types/CoreEventTypes';
import {NativeScrollEvent} from 'react-native/Libraries/Components/ScrollView/ScrollView';
import {

  useSharedValue,
} from 'react-native-reanimated';
import ACNoticeHorText from './src/ACNoticeHorText.tsx';



function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  const shareHeight = useSharedValue(0);
  const onScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    // const nativeEvent = event.nativeEvent;
    // shareHeight.value = event.nativeEvent.contentOffset.y / nativeEvent.contentSize.height * nativeEvent.layoutMeasurement.height;
  }, [shareHeight]);

  const canAni = useSharedValue(true);
  const aniViews = useMemo(() => {
    return Array.from({length: 40}).map((_, index) => {
      return <ACNoticeHorText key={`${index}.1`} color={'red'} canAni={canAni} content={'横向滚动公告，今天冰箱大促销。一个一个不要钱啊不要钱。快来快来快来123ashdoahsidohqioweoiqwe'}/>
    })
  }, []);
  return (
    <View style={{backgroundColor: 'while'}}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />
      <ScrollView
        style={{height: '100%', width: '100%'}} onScroll={onScroll}>
        {aniViews}
      </ScrollView>
    </View>
  );
}

export default App;
