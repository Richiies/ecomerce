import { gql } from '@apollo/client';

export const GET_PRODUCTS = gql`
  query GetProducts($filter: FilterProductsInput) {
    products(filter: $filter) { _id title description price category image stock }
  }
`;

export const GET_PRODUCT = gql`
  query GetProduct($id: ID!) {
    product(id: $id) { _id title description price category image stock }
  }
`;

export const GET_CATEGORIES = gql`
  query GetCategories { categories }
`;

export const GET_CART = gql`
  query GetCart {
    cart {
      items { _id quantity product { _id title price image stock } }
      total
    }
  }
`;

export const GET_MY_ORDERS = gql`
  query GetMyOrders {
    myOrders {
      _id totalAmount paymentStatus orderStatus createdAt
      items { _id title price quantity image }
      shippingAddress { street city state zipCode country }
    }
  }
`;

export const GET_ALL_ORDERS = gql`
  query GetAllOrders {
    allOrders {
      _id totalAmount paymentStatus orderStatus createdAt
      user { _id name email }
      items { _id title price quantity image }
      shippingAddress { street city state zipCode country }
    }
  }
`;

export const ME = gql`
  query Me { me { _id name email role } }
`;
