import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WebView from 'react-native-webview';

// 컴포넌트 JS 자리
const App = () => {
  const webViewUrl = 'https://project-ara.vercel.app';
  return (
    <SafeAreaView style={style.container}>
      <WebView
        style={style.webview}
        source={{ uri: webViewUrl }} // 웹뷰에 보여줄 URL 주소
        startInLoadingState={true} // 웹뷰가 로딩 중인 인디케이터 표시
        renderLoading={() => (
          // 웹뷰 로딩 중 표시될 로딩인디케이터 컴포넌트
          <View style={style.loadingContainer}>
            {/* 로딩 스피너 컴포넌트: 내장되어 있음 */}
            <ActivityIndicator size={'large'} color={'#0fe256c8'} />
          </View>
        )}
      />
    </SafeAreaView>
  );
};

// 컴포넌트 CSS 오브젝트 자리
const style = StyleSheet.create({
  // 전체 컨테이너 영역
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  divArea: {
    flex: 1,
  },
  // 웹뷰 영역
  webview: {
    flex: 1,
  },
  // 로딩영역
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
});

export default App;
