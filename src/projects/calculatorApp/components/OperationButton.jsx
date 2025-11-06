import { ACTIONS } from "..";

export default function OperationButton({ dispatch, operation, style }) {
  return (
    <button type="button" style={style}
      onClick={() => dispatch({ type: ACTIONS.CHOOSE_OPERATION, payload: { operation } })}
    >
      {operation}
    </button>
  );
}
