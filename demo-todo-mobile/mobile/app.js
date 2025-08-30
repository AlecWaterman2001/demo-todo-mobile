import React, { useEffect, useState, useCallback } from "react";
}
}, []);


useEffect(() => {
load();
}, [load]);


const onAdd = async (text) => {
try {
await api.addTodo(text);
await load();
} catch {
Alert.alert("Add failed", "Could not add the task.");
}
};


const onToggle = async (id) => {
try {
await api.toggleTodo(id);
await load();
} catch {
Alert.alert("Update failed", "Could not toggle the task.");
}
};


const onDelete = async (id) => {
try {
await api.deleteTodo(id);
await load();
} catch {
Alert.alert("Delete failed", "Could not delete the task.");
}
};


const onRefresh = async () => {
setRefreshing(true);
await load();
setRefreshing(false);
};


return (
<SafeAreaView style={styles.container}>
<StatusBar style="auto" />
<View style={styles.inner}>
<AddTaskBar onAdd={onAdd} />
<FlatList
data={todos}
keyExtractor={(item) => String(item.id)}
renderItem={({ item }) => (
<TaskItem item={item} onToggle={() => onToggle(item.id)} onDelete={() => onDelete(item.id)} />
)}
ListEmptyComponent={<EmptyState />}
contentContainerStyle={todos.length === 0 && styles.empty}
refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
/>
</View>
</SafeAreaView>
);
}


const styles = StyleSheet.create({
container: { flex: 1, backgroundColor: "#fff" },
inner: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
empty: { flexGrow: 1, justifyContent: "center" }
});