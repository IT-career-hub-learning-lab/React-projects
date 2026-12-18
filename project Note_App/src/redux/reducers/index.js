import { ADD_NOTE, REMOVE_NOTE, UPDATE_NOTE } from "../actions";

const initialState = {
  notes: [],
};
const noteReducer = (state = initialState, action) => {
  switch (action.type) {
    // case ADD_NOTE:
    //   return { ...state, notes: [...state.notes, action.payload] };
    // case REMOVE_NOTE:
    //   return { ...state, notes: [...state.notes, id === action.payload] };
    // case UPDATE_NOTE:
    //   return { ...state, notes: [...state.notes, id === action.payload] };
    default:
      return state;
  }
};

export default noteReducer;
