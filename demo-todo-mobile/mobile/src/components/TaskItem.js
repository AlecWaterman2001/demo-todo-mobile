import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";


export default function TaskItem({ item, onToggle, onDelete }) {
return (
<View style={styles.row}>
<TouchableOpacity style={styles.task} onPress={onToggle} accessibilityRole="checkbox" accessibilityState={{ checked: item.done }}>
<View style={[styles.checkbox, item.done && styles.checkboxChecked]} />
<Text style={[styles.text, item.done && styles.textDone]} numberOfLines={2}>{item.text}</Text>
</TouchableOpacity>
<TouchableOpacity onPress={onDelete} accessibilityRole="button" style={styles.delete}>
<Text style={styles.deleteText}>Delete</Text>
</TouchableOpacity>
</View>
);
}


const styles = StyleSheet.create({
row: { flexDirection: "row", alignItems: "center", paddingVertical: 8 },
task: { flexDirection: "row", alignItems: "center", flex: 1, gap: 10 },
checkbox: { width: 22, height: 22, borderRadius: 4, borderWidth: 1, borderColor: "#999" },
checkboxChecked: { backgroundColor: "#999" },
text: { fontSize: 16, flexShrink: 1 },
textDone: { textDecorationLine: "line-through", color: "#999" },
delete: { paddingHorizontal: 8, paddingVertical: 4, borderWidth: 1, borderColor: "#f00", borderRadius: 6 },
deleteText: { color: "#f00", fontWeight: "600" }
});