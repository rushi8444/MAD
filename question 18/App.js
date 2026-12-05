import { useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { CameraView, useCameraPermissions } from 'expo-camera';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function App() {
  const camera = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState(null);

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
        <Text style={styles.title}>Camera permission needed</Text>
        <Pressable onPress={requestPermission} style={styles.button}>
          <Text style={styles.buttonText}>Allow camera</Text>
        </Pressable>
      </View>
    );
  }

  async function takePhoto() {
    const photo = await camera.current?.takePictureAsync();
    if (photo?.uri) {
      setPhotoUri(photo.uri);
    }
  }

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <CameraView
        ref={camera}
        facing="back"
        style={styles.camera}
      />
      <Pressable
        accessibilityRole="button"
        onPress={takePhoto}
        style={styles.captureButton}
      >
        <View style={styles.shutter} />
      </Pressable>
      {photoUri ? (
        <View style={styles.preview}>
          <Image source={{ uri: photoUri }} style={styles.image} />
          <Text style={styles.caption}>Captured photo</Text>
        </View>
      ) : null}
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
    gap: 16,
    padding: 24,
    backgroundColor: '#f1f5f9',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
  },
  button: {
    padding: 16,
    borderRadius: 14,
    backgroundColor: '#2563eb',
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  captureButton: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    width: 76,
    height: 76,
    borderWidth: 4,
    borderRadius: 38,
    borderColor: '#ffffff',
  },
  shutter: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ffffff',
  },
  preview: {
    position: 'absolute',
    top: 58,
    left: 16,
    alignItems: 'center',
    padding: 8,
    borderRadius: 12,
    backgroundColor: '#000000aa',
  },
  image: {
    width: 80,
    height: 100,
    borderRadius: 8,
  },
  caption: {
    marginTop: 4,
    color: '#ffffff',
    fontSize: 11,
  },
});