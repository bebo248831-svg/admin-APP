
import Style from"./STYLE";
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, Alert, ScrollView, Image } from "react-native";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebaseConfig"; 


const Pdoduct =({navigation})=>{

        const [name, setName] = useState("");
        const [price, setPrice] = useState("");
        const [category, setCategory] = useState("coffee");
        const [description, setDescription] = useState("");
        const [imageUrl, setImageUrl] = useState("");
        const [loading, setLoading] = useState(false);
      
        const isValidUrl = (url) => {
          try { new URL(url); return true; } catch { return false; }
        };
      
        const onSave = async () => {
          try {
            if (!name.trim()) return Alert.alert("ناقص", "اكتب اسم المنتج");
            if (!price || isNaN(Number(price))) return Alert.alert("ناقص", "اكتب سعر صحيح");
            if (!category.trim()) return Alert.alert("ناقص", "اكتب التصنيف مثل coffee / dessert ...");
            if (!imageUrl.trim()) return Alert.alert("ناقص", "حط رابط صورة");
            if (!isValidUrl(imageUrl.trim())) return Alert.alert("خطأ", "رابط الصورة غير صحيح");
      
            setLoading(true);
      
            await addDoc(collection(db, "products"), {
              name: name.trim(),
              price: Number(price),
              category: category.trim().toLowerCase(),
              description: description.trim(),
              image: imageUrl.trim(),
              rating: 0,
              active: true,
              createdAt: serverTimestamp(),
            });
      
            Alert.alert("تم ✅", "انضاف المنتج");
            navigation.goBack();
          } catch (e) {
            Alert.alert("خطأ", e.message);
          } finally {
            setLoading(false);
          }
        };
      
        return (
          <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
            <Text style={{ fontSize: 22, fontWeight: "700" }}>Add New Product</Text>
      
            <TextInput
              placeholder="Name"
              value={name}
              onChangeText={setName}
              style={{ borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12 }}
            />
      
            <TextInput
              placeholder="Price"
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
              style={{ borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12 }}
            />
      
            <TextInput
              placeholder="Category (coffee / dessert / alcohol ...)"
              value={category}
              onChangeText={setCategory}
              style={{ borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12 }}
            />
      
            <TextInput
              placeholder="Image URL"
              value={imageUrl}
              onChangeText={setImageUrl}
              autoCapitalize="none"
              style={{ borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12 }}
            />
      
            {!!imageUrl && isValidUrl(imageUrl) && (
              <Image
                source={{ uri: imageUrl }}
                style={{ width: "100%", height: 180, borderRadius: 12, backgroundColor: "#eee" }}
                resizeMode="cover"
              />
            )}
      
            <TextInput
              placeholder="Description"
              value={description}
              onChangeText={setDescription}
              multiline
              style={{ borderWidth: 1, borderColor: "#ddd", borderRadius: 10, padding: 12, minHeight: 90 }}
            />
      
            <TouchableOpacity
              disabled={loading}
              onPress={onSave}
              style={{
                padding: 16,
                borderRadius: 12,
                alignItems: "center",
                backgroundColor: "#222",
                opacity: loading ? 0.6 : 1,
              }}
            >
              <Text style={{ color: "#fff", fontWeight: "700" }}>{loading ? "Saving..." : "Save Product"}</Text>
            </TouchableOpacity>
          </ScrollView>
        );
      }
    


export default Pdoduct;