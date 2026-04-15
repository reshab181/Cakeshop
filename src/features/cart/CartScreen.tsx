import React from 'react';
import { View, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { Card, Text, Button, IconButton } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { removeFromCart, updateCartItemQuantity, clearCart } from '../../store/cartSlice';
import type { RootState } from '../../store';

interface CartScreenProps {
  navigation?: any;
}

const CartScreen: React.FC<CartScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { items, totalPrice } = useSelector((state: RootState) => state.cart);

  const handleRemoveItem = (productId: string) => {
    dispatch(removeFromCart(productId));
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity > 0) {
      dispatch(updateCartItemQuantity({ productId, quantity }));
    }
  };

  const renderCartItem = ({ item }: any) => (
    <Card style={styles.itemCard}>
      <Card.Content>
        <View style={styles.itemContent}>
          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemPrice}>₹{item.price}</Text>
          </View>
          <View style={styles.quantityControl}>
            <IconButton
              icon="minus"
              size={20}
              onPress={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
            />
            <Text style={styles.quantity}>{item.quantity}</Text>
            <IconButton
              icon="plus"
              size={20}
              onPress={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
            />
          </View>
          <IconButton
            icon="delete"
            size={20}
            iconColor="#d32f2f"
            onPress={() => handleRemoveItem(item.productId)}
          />
        </View>
      </Card.Content>
    </Card>
  );

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>🛒</Text>
          <Text style={styles.emptyMessage}>Your cart is empty</Text>
          <Button
            mode="contained"
            onPress={() => navigation?.navigate('Home')}
            style={styles.continueButton}
          >
            Continue Shopping
          </Button>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shopping Cart</Text>
      </View>

      <FlatList
        data={items}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.productId}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.footer}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalPrice}>₹{totalPrice.toFixed(2)}</Text>
        </View>
        <Button
          mode="contained"
          onPress={() => navigation?.navigate('Checkout')}
          style={styles.checkoutButton}
          labelStyle={styles.checkoutButtonLabel}
        >
          Proceed to Checkout
        </Button>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: '#FFF8E1',
    borderBottomWidth: 1,
    borderBottomColor: '#FFE0B2',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF5722',
  },
  listContent: {
    padding: 15,
  },
  itemCard: {
    marginBottom: 15,
    backgroundColor: '#FFFFFF',
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
  },
  itemPrice: {
    fontSize: 14,
    color: '#FF5722',
    fontWeight: 'bold',
    marginTop: 5,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantity: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 10,
    color: '#212121',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 60,
    marginBottom: 20,
  },
  emptyMessage: {
    fontSize: 18,
    color: '#757575',
    marginBottom: 30,
  },
  continueButton: {
    backgroundColor: '#FF5722',
  },
  footer: {
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  totalLabel: {
    fontSize: 16,
    color: '#757575',
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF5722',
  },
  checkoutButton: {
    backgroundColor: '#FF5722',
    paddingVertical: 8,
  },
  checkoutButtonLabel: {
    fontSize: 16,
  },
});

export default CartScreen;