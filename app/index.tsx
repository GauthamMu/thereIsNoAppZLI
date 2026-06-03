import React from "react";
import { Pressable, Text, View } from "react-native";
import { Redirect } from "expo-router";

export default function Index() {
  const [count, setCount] = React.useState(0);
  const [text, setText] = React.useState("There is no app!");

  if (count >= 8) {
    return <Redirect href="/secret" />;
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Pressable
        onPress={() => {
          setCount((c) => c + 1);
          if (count === 6) {
            setText("Stop it!");
          }
        }}
      >
        <Text
          style={{
            fontFamily: "there-is-no-game",
            fontSize: 60,
            userSelect: "none",
            textAlign: "center",
          }}
          id="there-is-no-app-text"
        >
          {text}
        </Text>
      </Pressable>
    </View>
  );
}
