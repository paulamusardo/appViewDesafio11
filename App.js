import React from 'react';
import { View, Text } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: 30 }}>
      
      <View style={{ flex: 1, flexDirection: 'row' }}>
        
        <View style={{ flex: 1, margin: 5, padding: 10, backgroundColor: "gainsboro", flexDirection: 'column', alignItems: 'stretch', justifyContent: 'flex-start' }}>
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 10 }}>stretch / flex-start</Text>
          {/* Sem 'width' para poder esticar na horizontal */}
          <View style={{ height: 35, backgroundColor: 'lightblue', marginVertical: 2 }}></View>
          <View style={{ height: 35, backgroundColor: 'skyblue', marginVertical: 2 }}></View>
          <View style={{ height: 35, backgroundColor: 'steelblue', marginVertical: 2 }}></View>
        </View>

        <View style={{ flex: 1, margin: 5, padding: 10, backgroundColor: "gainsboro", flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 5 }}>center / space-between</Text>
          <View style={{ width: 40, height: 35, backgroundColor: 'lightblue' }}></View>
          <View style={{ width: 40, height: 35, backgroundColor: 'skyblue' }}></View>
          <View style={{ width: 40, height: 35, backgroundColor: 'steelblue' }}></View>
        </View>

      </View>

      <View style={{ flex: 1, flexDirection: 'row' }}>
        
        <View style={{ flex: 1, margin: 5, padding: 10, backgroundColor: "gainsboro", flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center' }}>
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 10 }}>align: flex-start / center</Text>
          <View style={{ width: 40, height: 35, backgroundColor: 'lightblue', marginVertical: 2 }}></View>
          <View style={{ width: 40, height: 35, backgroundColor: 'skyblue', marginVertical: 2 }}></View>
          <View style={{ width: 40, height: 35, backgroundColor: 'steelblue', marginVertical: 2 }}></View>
        </View>

        <View style={{ flex: 1, margin: 5, padding: 10, backgroundColor: "gainsboro", flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-around' }}>
          <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 5 }}>align: flex-end / space-around</Text>
          <View style={{ width: 40, height: 35, backgroundColor: 'lightblue' }}></View>
          <View style={{ width: 40, height: 35, backgroundColor: 'skyblue' }}></View>
          <View style={{ width: 40, height: 35, backgroundColor: 'steelblue' }}></View>
        </View>

      </View>

      <View style={{ flex: 1, flexDirection: 'row' }}>
        
        <View style={{ flex: 1, margin: 5, padding: 10, backgroundColor: "gainsboro", flexDirection: 'row', alignItems: 'stretch', justifyContent: 'space-around' }}>
          <View style={{ justifyContent: 'center' }}>
            <Text style={{ fontSize: 12, fontWeight: 'bold', marginRight: 5 }}>stretch row</Text>
          </View>
          <View style={{ width: 30, backgroundColor: 'lightblue' }}></View>
          <View style={{ width: 30, backgroundColor: 'skyblue' }}></View>
          <View style={{ width: 30, backgroundColor: 'steelblue' }}></View>
        </View>

        <View style={{ flex: 1, margin: 5, padding: 10, backgroundColor: "gainsboro", flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 12, fontWeight: 'bold', marginRight: 5 }}>center row</Text>
          </View>
          <View style={{ width: 30, height: 30, backgroundColor: 'lightblue' }}></View>
          <View style={{ width: 30, height: 30, backgroundColor: 'skyblue' }}></View>
          <View style={{ width: 30, height: 30, backgroundColor: 'steelblue' }}></View>
        </View>

      </View>

    </View>
  );
}