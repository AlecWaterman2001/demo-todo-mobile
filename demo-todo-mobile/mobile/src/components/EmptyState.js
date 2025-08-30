import React from "react";
import { View, Text, StyleSheet } from "react-native";


export default function EmptyState() {
return (
<View style={styles.wrap}>
<Text style={styles.title}>No tasks yet</Text>
<Text style={styles.subtitle}>Add your first task above.</Text>
</View>
);
}


const styles = StyleSheet.create({
wrap: { alignItems: "center", paddingVertical: 48 },
title: { fontSize: 18, fontWeight: "700" },
subtitle: { marginTop: 4, color: "#666" }
});