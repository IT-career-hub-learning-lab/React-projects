export const ADD_NOTE = "ADD_NOTE";
export const UPDATE_NOTE = "UPDATE_NOTE";
export const REMOVE_NOTE = "REMOVE_NOTE";

export const addNote = (id, title, text) => {
  return {
    type: ADD_NOTE,
    payload: { id: Math.floor(Math.random() * 100000) + 1, title, text },
  };
};
export const updateNote = (id, title, text) => {
  return {
    type: UPDATE_NOTE,
    payload: { id, title, text },
  };
};
export const removeNote = (id) => {
  return {
    type: REMOVE_NOTE,
    payload: { id },
  };
};
