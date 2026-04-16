export const initialState = {
  players: [],
  matches: [],
  sessions: [],
  session: null,
  page: "players",
  darkMode: false,
};

export function appReducer(state, action) {
  switch (action.type) {
    case "ADD_PLAYER":
      return { ...state, players: [...state.players, action.payload] };
    case "UPDATE_PLAYER":
      return {
        ...state,
        players: state.players.map((player) => (player.id === action.payload.id ? action.payload : player)),
      };
    case "DELETE_PLAYER":
      return {
        ...state,
        players: state.players.filter((player) => player.id !== action.payload),
      };
    case "START_SESSION":
      return { ...state, session: action.payload, page: "session" };
    case "UPDATE_SESSION":
      return { ...state, session: action.payload };
    case "END_SESSION":
      return {
        ...state,
        matches: [...state.matches, ...action.payload.matches],
        sessions: action.payload.summary ? [...state.sessions, action.payload.summary] : state.sessions,
        session: null,
        page: "history",
      };
    case "SET_PAGE":
      return { ...state, page: action.payload };
    case "TOGGLE_DARK":
      return { ...state, darkMode: !state.darkMode };
    case "LOAD":
      return { ...state, ...action.payload };
    default:
      return state;
  }
}
