import React from "react";
import { View, Text, FlatList, StyleSheet, Image, TouchableOpacity } from "react-native";

type Coffee = {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  rating: number;
};

const coffeeMenu: Coffee[] = [
  {
    id: "1",
    name: "Espresso",
    price: "$2.50",
    description: "Strong, concentrated coffee served in a small shot",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
    rating: 4.8
  },
  {
    id: "2",
    name: "Cappuccino",
    price: "$3.50",
    description: "Perfect balance of espresso, steamed milk and foam",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
    rating: 4.7
  },
  {
    id: "3",
    name: "Latte",
    price: "$4.00",
    description: "Smooth blend of espresso and steamed milk",
    image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400",
    rating: 4.6
  },
  {
    id: "4",
    name: "Mocha",
    price: "$4.50",
    description: "Chocolate-infused espresso with steamed milk",
    image: "https://hoxtoncoffee.com/cdn/shop/articles/latte-art-on-mocha_1728x.jpg?v=1660069726",
    rating: 4.5
  },
  {
    id: "5",
    name: "Americano",
    price: "$3.00",
    description: "Espresso diluted with hot water for a smoother taste",
    image: "https://images.unsplash.com/photo-1551269901-5c5e14c25df7?w=400",
    rating: 4.3
  },
  {
    id: "6",
    name: "Macchiato",
    price: "$3.25",
    description: "Espresso with a small amount of milk foam",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400",
    rating: 4.4
  },
  {
    id: "7",
    name: "Flat White",
    price: "$4.25",
    description: "Creamy espresso with microfoam",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
    rating: 4.6
  },
  {
    id: "8",
    name: "Cold Brew",
    price: "$4.75",
    description: "Coffee steeped in cold water for 12+ hours",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
    rating: 4.7
  },
  {
    id: "9",
    name: "Iced Coffee",
    price: "$3.75",
    description: "Chilled coffee served over ice",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400",
    rating: 4.2
  },
  {
    id: "10",
    name: "Affogato",
    price: "$5.50",
    description: "Espresso poured over vanilla ice cream",
    image: "https://cdn.apartmenttherapy.info/image/upload/f_auto,q_auto:eco,c_fill,g_auto,w_1456,h_1092/k%2FPhoto%2FRecipes%2F2020-07-How-to-make-affogato-at-home%2FKitchn_HowTo_Affogato_0281",
    rating: 4.9
  },
  {
    id: "11",
    name: "Turkish Coffee",
    price: "$4.00",
    description: "Finely ground coffee brewed in a cezve",
    image: "https://livingthegourmet.com/wp-content/uploads/2021/03/Turkish-Coffee-Ibrik-9.jpg",
    rating: 4.5
  },
  {
    id: "12",
    name: "Irish Coffee",
    price: "$6.50",
    description: "Coffee spiked with Irish whiskey and topped with cream",
    image: "https://media.istockphoto.com/id/536089025/photo/homemade-irish-coffee-with-whiskey.jpg?s=612x612&w=0&k=20&c=2ic1V1h_8ul87v0NYP-nVnNgIV-cf7ooMzQifQnBd0Y=",
    rating: 4.8
  },
  {
    id: "13",
    name: "Cortado",
    price: "$3.75",
    description: "Equal parts espresso and warm milk",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400",
    rating: 4.4
  },
  {
    id: "14",
    name: "Red Eye",
    price: "$3.50",
    description: "Drip coffee with a shot of espresso",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
    rating: 4.3
  },
  {
    id: "15",
    name: "Café au Lait",
    price: "$3.25",
    description: "French style coffee with warm milk",
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400",
    rating: 4.2
  },
  {
    id: "16",
    name: "Vietnamese Coffee",
    price: "$4.50",
    description: "Strong dark roast with sweetened condensed milk",
    image: "https://media.istockphoto.com/id/1288411193/photo/coconut-iced-coffee.jpg?s=612x612&w=0&k=20&c=h8K_41Y60D2tIuNg5l2xAJyEXYo7-lXaD_-YrZwnqnU=",
    rating: 4.7
  },
  {
    id: "17",
    name: "Greek Frappé",
    price: "$4.75",
    description: "Foamy iced coffee drink from Greece",
    image: "https://www.mygingergarlickitchen.com/wp-content/uploads/2024/07/greek-frappe-2.jpg",
    rating: 4.6
  },
  {
    id: "18",
    name: "Café Bombón",
    price: "$4.25",
    description: "Spanish coffee with sweetened condensed milk",
    image: "https://www.shutterstock.com/image-photo/glass-cup-delicious-cafe-bombon-600nw-2272031869.jpg",
    rating: 4.5,
  },
  {
    id: "19",
    name: "Vienna Coffee",
    price: "$5.00",
    description: "Two shots of espresso with whipped cream",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpfmodEDIhxOCOjEpxGxmvnEv7PGxY1gGNJg&s",
    rating: 4.6
  },
  {
    id: "20",
    name: "Carajillo",
    price: "$6.00",
    description: "Spanish coffee with rum, whiskey, or brandy",
    image: "https://theothersideofthetortilla.com/wp-content/uploads/2014/09/carajillo-TOSOTT-featured.jpg",
    rating: 4.7
  }
];

const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  
  return (
    <View style={styles.ratingContainer}>
      {[...Array(5)].map((_, i) => (
        <Text key={i} style={styles.star}>
          {i < fullStars ? "★" : hasHalfStar && i === fullStars ? "★" : "☆"}
        </Text>
      ))}
      <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
    </View>
  );
};

const Explore: React.FC = () => {
  const renderItem = ({ item }: { item: Coffee }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.9}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <View style={styles.nameContainer}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>{item.price}</Text>
        </View>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        <StarRating rating={item.rating} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Artisan Coffee Menu</Text>
        <Text style={styles.subtitle}>Discover our premium selections</Text>
      </View>
      
      <FlatList
        data={coffeeMenu}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default Explore;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f0e8", // Warm beige background
  },
  header: {
    backgroundColor: "#3e2723", // Dark coffee brown
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    fontFamily: "serif",
  },
  subtitle: {
    fontSize: 16,
    color: "#d7ccc8",
    textAlign: "center",
    marginTop: 5,
  },
  listContent: {
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#5d4037",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    flexDirection: "row",
    height: 120,
  },
  image: {
    width: 120,
    height: "100%",
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },
  nameContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#3e2723",
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#6d4c41",
  },
  description: {
    fontSize: 14,
    color: "#795548",
    marginTop: 4,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  star: {
    color: "#ff9800",
    fontSize: 16,
    marginRight: 2,
  },
  ratingText: {
    fontSize: 14,
    color: "#8d6e63",
    marginLeft: 6,
  },
});