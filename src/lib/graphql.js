export const CHECKOUT_FRAGMENT = `
  fragment CheckoutFragment on Checkout {
    id
    token
    totalPrice {
      gross {
        amount
        currency
      }
    }
    lines {
      id
      quantity
      totalPrice {
        gross {
          amount
          currency
        }
      }
      variant {
        id
        name
        product {
          name
          thumbnail {
            url
          }
        }
      }
    }
  }
`;

export const CHECKOUT_CREATE_MUTATION = `
  mutation CheckoutCreate($input: CheckoutCreateInput!) {
    checkoutCreate(input: $input) {
      checkout {
        ...CheckoutFragment
      }
      errors {
        field
        message
      }
    }
  }
  ${CHECKOUT_FRAGMENT}
`;

export const CHECKOUT_QUERY = `
  query CheckoutFetch($id: ID!) {
    checkout(id: $id) {
      ...CheckoutFragment
    }
  }
  ${CHECKOUT_FRAGMENT}
`;

export const CHECKOUT_LINES_ADD_MUTATION = `
  mutation CheckoutLinesAdd($id: ID!, $lines: [CheckoutLineInput!]!) {
    checkoutLinesAdd(id: $id, lines: $lines) {
      checkout {
        ...CheckoutFragment
      }
      errors {
        field
        message
      }
    }
  }
  ${CHECKOUT_FRAGMENT}
`;

export const PRODUCTS_QUERY = `
  query ProductsFetch($first: Int!) {
    products(first: $first, channel: "default-channel") {
      edges {
        node {
          id
          name
          description
          thumbnail {
            url
            alt
          }
          variants {
            id
            name
            pricing {
              price {
                gross {
                  amount
                  currency
                }
              }
            }
          }
        }
      }
    }
  }
`;
