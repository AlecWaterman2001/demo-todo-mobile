import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";


export default function AddTaskBar({ onAdd }) {
const [text, setText] = useState("");


const submit = () => {
const t = text.trim();
if (!t) return;
onAdd(t);
setText("");
};


return (
<View style={styles.row}>
<TextInput
style={styles.input}
placeholder="New task"
value={text}
onChangeText={setText}
onSubmitEditing={submit}
returnKeyType="done"
/>
<TouchableOpacity accessibilityRole="button" style={styles.btn} onPress={submit}>
<Text style={styles.btnText}>Add</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
row: { flexDirection: "row", gap: 8, marginBottom: 12 },
input: { flex: 1, borderWidth: 1, borderColor: "#ddd", borderRadius: 8, paddingHorizontal: 12, height: 44 },
btn: { paddingHorizontal: 16, height: 44, borderRadius: 8, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#222" },
btnText: { fontWeight: "600" }
});