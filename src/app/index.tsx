import {
    View,
    Text,
    FlatList,
    Pressable,
    StyleSheet,
    Alert,
} from "react-native";

import { router } from "expo-router";

import { AppContext } from "./AppProvider";
import { useContext, useState } from "react";

export default function Index() {
    const { applications, deleteApplication } = useContext(AppContext);
    const [filter, setFilter] = useState("All");
    const appList = applications.filter((app) => filter === "All" || app.status === filter)

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Job Application Tracker
            </Text>

            {/* Summary */}

            <View style={styles.summary}>
                <Text>
                    Total Applications:
                    {" "}
                    {appList.length}
                </Text>
            </View>

            {/* Filters */}

            <View style={styles.filters}>
                <Pressable style={[styles.filterButton,
                filter === "All" && styles.selectedFilterButton]}
                    onPress={() => setFilter("All")}>
                    <Text>All</Text>
                </Pressable>

                <Pressable style={[styles.filterButton,
                filter === "Applied" && styles.selectedFilterButton]}
                    onPress={() => setFilter("Applied")}>
                    <Text>Applied</Text>
                </Pressable>

                <Pressable style={[styles.filterButton,
                filter === "Interview" && styles.selectedFilterButton]}
                    onPress={() => setFilter("Interview")}>
                    <Text>Interview</Text>
                </Pressable>

                <Pressable style={[styles.filterButton,
                filter === "Offer" && styles.selectedFilterButton]}
                    onPress={() => setFilter("Offer")}>
                    <Text>Offer</Text>
                </Pressable>

                <Pressable style={[styles.filterButton,
                filter === "Rejected" && styles.selectedFilterButton]}
                    onPress={() => setFilter("Rejected")}>
                    <Text>Rejected</Text>
                </Pressable>
            </View>

            {/* Applications */}

            <FlatList
                data={appList}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <Pressable
                        style={styles.card}
                        onPress={() =>
                            router.push({
                                pathname: "/ApplicationFormScreen",
                                params: {
                                    id: item.id
                                },
                            })
                        }
                    >
                        <Text style={styles.company}>
                            {item.company}
                        </Text>

                        <Text>{item.jobTitle}</Text>

                        <Text>{item.status}</Text>

                        <Text>{item.dateApplied}</Text>
                        <Pressable style={styles.deleteButton} onPress={() => Alert.alert("Delete application?", "This cannot be undone.", [
                            { text: "Cancel", style: "cancel" },
                            { text: "OK", style: "destructive", onPress: () => deleteApplication(item.id) },
                        ]
                        )}>
                            <Text>Delete</Text>
                        </Pressable>
                    </Pressable>
                )}
                ListEmptyComponent={
                    <Text style={styles.empty}>
                        No applications yet.
                    </Text>
                }
            />

            {/* Add Button */}

            <Pressable
                style={styles.addButton}
                onPress={() =>
                    router.push("/ApplicationFormScreen")
                }
            >
                <Text style={styles.addButtonText}>
                    Add Application
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },

    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 16,
    },

    summary: {
        marginBottom: 16,
        gap: 4,
    },

    filters: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        marginBottom: 16,
    },

    filterButton: {
        borderWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },

    selectedFilterButton: {
        backgroundColor: "#007AFF",
        borderColor: "#007AFF",
    },

    card: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
    },

    company: {
        fontSize: 18,
        fontWeight: "bold",
    },

    empty: {
        textAlign: "center",
        marginTop: 32,
    },

    deleteButton: {
        backgroundColor: "#dc3545",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
        alignItems: "center",
        width: 60
    },

    addButton: {
        backgroundColor: "#2563eb",
        padding: 16,
        borderRadius: 8,
    },

    addButtonText: {
        color: "white",
        textAlign: "center",
        fontWeight: "bold",
    },
});