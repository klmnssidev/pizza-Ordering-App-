import React from 'react'
import { Text, View } from 'react-native'

const orders = () => {
  return (
    <View  style={{flex: 1, padding: 10 , backgroundColor: 'black' }}>
      <Image source={{ uri: 'https://www.apple.com/v/home/takeover/r/images/overview/iphone-17-pro/iphone_17_pro_logo__e4njmz5zbwuq_large_2x.png'}} style={{width: '100%', height: '50%', resizeMode: 'contain'}}/>
      <View >
      <Image source={{ uri: 'https://www.apple.com/v/home/takeover/r/images/overview/iphone-17-pro/iphone_17_pro__cwk14kjd9i0y_large_2x.png'}} style={{width: '100%', height: '50%', resizeMode: 'contain'}}/>
      </View>
    </View>
  )
}

export default orders