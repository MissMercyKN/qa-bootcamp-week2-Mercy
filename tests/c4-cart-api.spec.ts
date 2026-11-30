import { test, expect } from '@playwright/test';

const API_BASE = 'https://api.practicesoftwaretesting.com';

test('C4 Add to a cart', async ({ request }) => {
  let cartId: string | undefined;

  try {
    // 1. Create a new cart -> expect 201
    const createCartRes = await request.post(`${API_BASE}/carts`);
    expect(createCartRes.status()).toBe(201);
    const cartBody = await createCartRes.json();
    cartId = cartBody.id;
    expect(cartId).toBeTruthy();

    // 2. Fetch a real product ID dynamically from the catalog
    const productsRes = await request.get(`${API_BASE}/products`);
    expect(productsRes.status()).toBe(200);
    const productsBody = await productsRes.json();
    const productId = productsBody.data[0].id;

    // 3. Add that product to the cart -> expect 200
    const addItemRes = await request.post(`${API_BASE}/carts/${cartId}`, {
      data: {
        product_id: productId,
        quantity: 1,
      },
    });
    expect(addItemRes.status()).toBe(200);

    // 4. Read the cart back -> expect the product is inside
    const getCartRes = await request.get(`${API_BASE}/carts/${cartId}`);
    expect(getCartRes.status()).toBe(200);
    const getCartBody = await getCartRes.json();

    const addedItem = getCartBody.cart_items.find(
      (item: { product_id: string; quantity: number }) => item.product_id === productId
    );
    expect(addedItem).toBeDefined();
    expect(addedItem.quantity).toBe(1);
  } finally {
    // 5. Clean up the cart we created
    if (cartId) {
      const deleteRes = await request.delete(`${API_BASE}/carts/${cartId}`);
      expect([200, 204]).toContain(deleteRes.status());
    }
  }
});