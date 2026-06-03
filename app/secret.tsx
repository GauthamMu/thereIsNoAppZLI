import { React, useEffect, useState } from "react";
import {
  Pressable,
  TextInput,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";

export default function Secret() {
  const [text, setText] = useState("");

  // Secret page that allows the user to save some text in AsyncStorage. The text is loaded when the component mounts.
  useEffect(() => {
    AsyncStorage.getItem("text").then((value) => {
      if (value) {
        setText(value);
      } else {
        setText("");
      }
    });
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <TextInput
            placeholder="Alright fine, you win.

This is the secret page."
            value={text}
            onChangeText={setText}
            multiline
            style={{
              borderWidth: 1,
              borderColor: "gray",
              padding: 10,
              width: "80%",
              height: "80%",
              textAlignVertical: "top",
              fontFamily: "there-is-no-game",
            }}
          />
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => {
              AsyncStorage.setItem("text", text);
            }}
          >
            <Text
              style={{
                fontFamily: "there-is-no-game",
                userSelect: "none",
                fontSize: 18,
              }}
            >
              Save
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  saveButton: {
    marginTop: 10,
    padding: 20,
    backgroundColor: "#eaeaea",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 10,
  },
});
