import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { VideoView, useVideoPlayer } from "expo-video";
import * as ScreenOrientation from "expo-screen-orientation";

export default function VideoPlayer() {
  const { url } = useLocalSearchParams<{ url?: string }>();
  const [loading, setLoading] = useState(true);

  // Call the hook unconditionally at the top level
  const player = useVideoPlayer(url || "", (player) => {
    if (url) {
      player.play();
      player.volume = 1.0;
    }
  });

  // Lock this screen only
  useEffect(() => {
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
    return () => {
      ScreenOrientation.unlockAsync();
    };
  }, []);

  // Event listener for video loading state
  useEffect(() => {
    const subscription = player.addListener("statusChange", (newStatus) => {
      if (newStatus.status === "readyToPlay") {
        setLoading(false);
      }
    });

    return () => {
      subscription.remove();
    };
  }, [player]);

  // Now handle the conditional rendering after all hooks
  if (!url) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "white" }}>No video URL provided</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadText}>Loading...</Text>
        </View>
      )}

      <VideoView
        style={styles.video}
        player={player}
        nativeControls
        contentFit="contain"
        allowsFullscreen
        allowsPictureInPicture
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
  video: { width: "100%", height: "100%" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "black" },
  loader: {
    position: "absolute",
    top: 0, bottom: 0, left: 0, right: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  loadText: { color: "white", marginTop: 10 },
});