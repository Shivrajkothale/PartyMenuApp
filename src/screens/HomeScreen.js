import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { DISHES } from '../data/dishes1';

const MEAL_TYPES = ['STARTER', 'MAIN COURSE', 'DESSERT', 'SIDES'];

export default function HomeScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const [selectedMeal, setSelectedMeal] = useState('MAIN COURSE');
  const [selectedType, setSelectedType] = useState(null);
  const [selectedDishes, setSelectedDishes] = useState([]);

  const handleAddRemove = (dishId) => {
    if (selectedDishes.includes(dishId)) {
      setSelectedDishes(selectedDishes.filter((id) => id !== dishId));
    } else {
      setSelectedDishes([...selectedDishes, dishId]);
    }
  };

  const filteredDishes = DISHES.filter(
    (dish) =>
      dish.mealType === selectedMeal &&
      (!selectedType || dish.type === selectedType) &&
      dish.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // Count selected dishes for each meal type
  const getSelectedCount = (meal) => {
    return DISHES.filter(
      (dish) => dish.mealType === meal && selectedDishes.includes(dish.id)
    ).length;
  };

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <TextInput
        placeholder="Search dish for your party..."
        style={styles.searchBar}
        value={searchText}
        onChangeText={setSearchText}
      />

      {/* Meal Type Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabs}
      >
        {MEAL_TYPES.map((meal) => {
          const selectedCount = getSelectedCount(meal);
          return (
            <TouchableOpacity
              key={meal}
              onPress={() => setSelectedMeal(meal)}
              style={[
                styles.tab,
                selectedMeal === meal && styles.tabActive,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedMeal === meal && { color: '#fff' },
                ]}
              >
                {meal}
                {selectedCount > 0 ? ` (${selectedCount})` : ''}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Veg / Non-Veg Toggle */}
      <View style={styles.vegFilterContainer}>
        <TouchableOpacity
          onPress={() => setSelectedType('VEG')}
          style={styles.vegCircle}
        >
          <View
            style={[
              styles.circle,
              {
                backgroundColor:
                  selectedType === 'VEG' ? 'green' : '#d4f4dd',
                borderWidth: selectedType === 'VEG' ? 2 : 0,
                borderColor: selectedType === 'VEG' ? '#333' : 'transparent',
              },
            ]}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setSelectedType('NON-VEG')}
          style={styles.vegCircle}
        >
          <View
            style={[
              styles.circle,
              {
                backgroundColor:
                  selectedType === 'NON-VEG' ? 'red' : '#ffd6d6',
                borderWidth: selectedType === 'NON-VEG' ? 2 : 0,
                borderColor:
                  selectedType === 'NON-VEG' ? '#333' : 'transparent',
              },
            ]}
          />
        </TouchableOpacity>
      </View>

      {/* Dish List */}
      <FlatList
        data={filteredDishes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>{item.description}</Text>
              <View style={styles.actions}>
                <Button
                  title={selectedDishes.includes(item.id) ? 'Remove' : 'Add'}
                  onPress={() => handleAddRemove(item.id)}
                />
                <Button
                  title="Ingredients"
                  onPress={() =>
                    navigation.navigate('Ingredients', { dish: item })
                  }
                />
              </View>
            </View>
          </View>
        )}
      />

      {/* Selection Summary */}
      <View style={styles.footer}>
        <Text>Total Dish Selected: {selectedDishes.length}</Text>
        <TouchableOpacity style={styles.continueButton}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  searchBar: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 25,
    marginBottom: 10,
    paddingHorizontal: 15,
    backgroundColor: '#fff',
  },
  tabs: { flexDirection: 'row', marginBottom: 10 },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#eee',
    marginRight: 8,
  },
  tabActive: {
    backgroundColor: '#FFA500', // Orange
  },
  tabText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  filter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff',
    marginBottom: 10,
    alignItems: 'center',
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 10,
  },
  ingredientText: {
    color: '#ff6600',
    marginTop: 5,
  },
  addButton: {
    backgroundColor: '#d4f4dd',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 15,
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  addText: {
    color: 'green',
    fontWeight: 'bold',
  },
  continueButton: {
    backgroundColor: '#000',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  continueText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderTopWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  vegFilterContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  vegCircle: {
    marginRight: 10,
  },
  circle: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
});
