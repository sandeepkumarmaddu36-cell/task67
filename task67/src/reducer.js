export const initialState = { basket: [], user: null };

export const getBasketTotal = (b) => b?.reduce((a, i) => i.price + a, 0);

export default (state, action) => {
  switch (action.type) {
    case 'ADD_TO_BASKET':
      return { ...state, basket: [...state.basket, action.item] };
    case 'REMOVE_FROM_BASKET':
      return { ...state, basket: state.basket.filter(i => i.id !== action.id) };
    case 'SET_USER':
      return { ...state, user: action.user };
    case 'EMPTY_BASKET':
      return { ...state, basket: [] };
    default:
      return state;
  }
};