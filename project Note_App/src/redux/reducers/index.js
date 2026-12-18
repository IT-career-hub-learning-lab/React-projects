import { ADD_NOTE, REMOVE_NOTE, UPDATE_NOTE } from "../actions";

const initialState = {
  notes: [],
};
const noteReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_NOTE:
      return { ...state, notes: [...state.notes, action.payload] };

    case REMOVE_NOTE:
      console.log(action.payload);
      return {
        ...state,
        notes: state.notes.filter((note) => note.id !== action.payload),
      };

    case UPDATE_NOTE:
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === action.payload.id ? { ...note, ...action.payload } : note,
        ),
      };

    default:
      return state;
  }
};

export default noteReducer;
