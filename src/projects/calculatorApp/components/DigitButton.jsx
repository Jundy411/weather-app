import { ACTIONS } from "..";

export default function DigitButton({ dispatch, digit, style }) {
  return (
    <button type="button"  style={style}
      onClick={() => dispatch({ type: ACTIONS.ADD_DIGIT, payload: { digit } })}
    >
      {digit}
    </button>
  );
}
