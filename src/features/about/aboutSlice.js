
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  content: {
    title: 'Welcome to ShopEase – your one-stop destination for quality, convenience, and unbeatable prices.',
    description:
      "At ShopEase, we believe shopping should be simple, enjoyable, and accessible to everyone. Since our launch in 2024, we’ve been committed to delivering top-notch products straight to your doorstep, whether you're looking for the latest fashion trends, must-have gadgets, home essentials, or beauty products.",
    benefits: [
      'Wide Range of Products: Explore our extensive collection of products across various categories, handpicked to meet your needs and preferences.',
      'Quality Assurance: We prioritize quality and ensure that every product meets our high standards before it reaches you.',
      'Customer-Centric Approach: Your satisfaction is our top priority. Our dedicated customer support team is here to assist you with any queries or concerns.',
      'Secure Shopping Experience: Shop with confidence knowing that your personal information is protected with the latest security measures.',
      'Fast and Reliable Shipping: Enjoy quick delivery right to your doorstep, so you can start enjoying your purchases sooner.',
    ],
    closing:
      'Our goal is to make online shopping smooth and satisfying. We’re constantly updating our catalog and improving our services to bring you the best possible experience.',
  },
};

const aboutSlice = createSlice({
  name: 'about',
  initialState,
  reducers: {},
});

export default aboutSlice.reducer;
