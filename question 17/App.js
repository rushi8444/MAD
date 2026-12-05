import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraReady, setCameraReady] = useState(false);

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Checking camera permission…</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <StatusBar style="dark" />
        <Text style={styles.title}>Camera access</Text>
        <Text style={styles.copy}>
          Allow camera access to open the preview.
        </Text>
        <Button title="Grant permission" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <CameraView
        facing="back"
        onCameraReady={() => setCameraReady(true)}
        style={styles.camera}
      />
      <Text style={styles.status}>
        {cameraReady ? 'Camera is ready' : 'Starting camera…'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#111827',
  },
  camera: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
    backgroundColor: '#f1f5f9',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
  },
  copy: {
    color: '#64748b',
    textAlign: 'center',
  },
  status: {
    position: 'absolute',
    bottom: 32,
    alignSelf: 'center',
    padding: 12,
    borderRadius: 16,
    color: '#ffffff',
    backgroundColor: '#00000099',
  },
});