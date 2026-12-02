import { createContext, useContext, useReducer, useEffect } from "react";

const ReadingListContext = createContext();

const initialState = {
  items: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK": {
      const exists = state.items.find((b) => b.id === action.payload.id);
      if (exists) return state;
      return { ...state, items: [...state.items, action.payload] };
    }
    case "REMOVE_BOOK":
      return {
        ...state,
        items: state.items.filter((b) => b.id !== action.payload),
      };
    case "CLEAR_LIST":
      return { ...state, items: [] };
    case "SET_LIST":
      return { ...state, items: action.payload };
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load from localStorage on first render
  useEffect(() => {
    const saved = localStorage.getItem("readingList");
    if (saved) {
      try {
        dispatch({ type: "SET_LIST", payload: JSON.parse(saved) });
      } catch {}
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("readingList", JSON.stringify(state.items));
  }, [state.items]);

  const addBook = (book) => dispatch({ type: "ADD_BOOK", payload: book });
  const removeBook = (id) => dispatch({ type: "REMOVE_BOOK", payload: id });
  const clearList = () => dispatch({ type: "CLEAR_LIST" });

  return (
    <ReadingListContext.Provider
      value={{ items: state.items, count: state.items.length, addBook, removeBook, clearList }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  return useContext(ReadingListContext);
}