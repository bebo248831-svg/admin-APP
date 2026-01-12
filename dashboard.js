import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

export default function AdminDashboard({navigation}) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Admin Dashboard</Text>
          <Text style={styles.subtitle}>Coffee Shop Overview</Text>
        </View>

        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.8}>
        <MaterialCommunityIcons name="account-outline" size={22} color="#6f4e37" />
        </TouchableOpacity>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsContainer}>
        {/* Card 1 */}
        <View style={styles.card}>
          <View style={styles.iconWrap}>
            <MaterialCommunityIcons name="cash" size={20} color="#6f4e37" />
          </View>
          <Text style={styles.cardValue}>$2450</Text>
          <Text style={styles.cardLabel}>Today Revenue</Text>
        </View>

        {/* Card 2 */}
        <View style={styles.card}>
          <View style={styles.iconWrap}>
            <MaterialCommunityIcons name="cart" size={20} color="#6f4e37" />
          </View>
          <Text style={styles.cardValue}>128</Text>
          <Text style={styles.cardLabel}>Orders</Text>
        </View>

        {/* Card 3 */}
        <View style={styles.card}>
          <View style={styles.iconWrap}>
            <MaterialCommunityIcons name="account-group" size={20} color="#6f4e37" />
          </View>
          <Text style={styles.cardValue}>76</Text>
          <Text style={styles.cardLabel}>Customers</Text>
        </View>

        {/* Card 4 */}
        <View style={styles.card}>
          <View style={styles.iconWrap}>
            <MaterialCommunityIcons name="trending-up" size={20} color="#6f4e37" />
          </View>
          <Text style={styles.cardValue}>18%</Text>
          <Text style={styles.cardLabel}>Growth</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>

      <TouchableOpacity style={styles.actionBtn} activeOpacity={0.85}>
        <View style={styles.actionLeft}>
          <View style={styles.actionIcon}>
            <MaterialCommunityIcons name="plus-circle-outline" size={20} color="#fff" />
          </View>
          <Text 
            
          style={styles.actionText}>Add New Product</Text>
        </View>
        <MaterialCommunityIcons
          onPress={() => navigation.navigate("Pdoduct")}
         name="chevron-right" size={24} color="#fff"
      />
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionBtn} activeOpacity={0.85}>
        <View style={styles.actionLeft}>
          <View style={styles.actionIcon}>
            <MaterialCommunityIcons name="clipboard-list-outline" size={20} color="#fff" />
          </View>
          <Text style={styles.actionText}>View Orders</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={24} color="#fff" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.actionBtn} activeOpacity={0.85}>
        <View style={styles.actionLeft}>
          <View style={styles.actionIcon}>
            <MaterialCommunityIcons name="shape-outline" size={20} color="#fff" />
          </View>
          <Text style={styles.actionText}>Manage Categories</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={24} color="#fff" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F3EF",
  },
  content: {
    padding: 16,
    paddingTop: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#2C2C2C",
    marginTop: 45,
  },
  subtitle: {
    color: "#7A7A7A",
    marginTop: 4,
  },
  headerBtn: {width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E9E2DA",
    alignItems: "center",
    justifyContent: "center",
  },

  statsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#EFE7DE",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#F3ECE5",
    alignItems: "center",
    justifyContent: "center",
  },
  cardValue: {
    fontSize: 20,
    fontWeight: "800",
    marginTop: 10,
    color: "#1E1E1E",
  },
  cardLabel: {
    color: "#7A7A7A",
    marginTop: 4,
    fontSize: 13,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 12,
    color: "#2C2C2C",
  },

  actionBtn: {
    backgroundColor: "#6f4e37",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.10,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  actionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  actionIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: {
    color: "#fff",
    fontWeight: "700",
  },
});