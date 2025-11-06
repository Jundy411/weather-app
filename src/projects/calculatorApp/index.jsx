import { useReducer } from "react";
import DigitButton from "./components/DigitButton";
import OperationButton from "./components/OperationButton";

// global variable
export const ACTIONS = {
  ADD_DIGIT: "add-digit",
  CHOOSE_OPERATION: "choose-operation",
  CLEAR: "clear",
  DELETE_DIGIT: "delete-digit",
  EVALUATE: "evaluate",
};

function reducer(state, { type, payload }) {
  switch (type) {
    case ACTIONS.ADD_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          currentOperand: payload.digit,
          overwrite: false,
        };
      }
      if (payload.digit === "0" && state.currentOperand === "0") {
        return state;
      }
      if (payload.digit === "." && state.currentOperand.includes(".")) {
        return state;
      }

      return {
        ...state,
        currentOperand: `${state.currentOperand || ""}${payload.digit}`,
      };
    case ACTIONS.CHOOSE_OPERATION:
      if (state.currentOperand == null && state.previousOperand == null) {
        return state;
      }

      if (state.currentOperand == null) {
        return {
          ...state,
          operation: payload.operation,
        };
      }
      if (state.previousOperand == null) {
        return {
          ...state,
          operation: payload.operation,
          previousOperand: state.currentOperand,
          currentOperand: null,
        };
      }
      return {
        ...state,
        previousOperand: evaluate(state),
        operation: payload.operation,
        currentOperand: null,
      };

    case ACTIONS.CLEAR:
      return {};

    case ACTIONS.DELETE_DIGIT:
      if (state.overwrite) {
        return {
          ...state,
          overwrite: false,
          currentOperand: null,
        };
      }
      if(state.currentOperand == null) return state
      if(state.currentOperand.length === 1){
        return{...state,currentOperand:null}
      }
      return{
        ...state,
        currentOperand : state.currentOperand.slice(0,-1)
      }
      
    case ACTIONS.EVALUATE:
      if (
        state.operation == null ||
        state.currentOperand == null ||
        state.previousOperand == null
      ) {
        return state;
      }
      return {
        ...state,
        overwrite: true,
        previousOperand: null,
        operation: null,
        currentOperand: evaluate(state),
      };
  }
}

function evaluate({ currentOperand, previousOperand, operation }) {
  const current = parseFloat(currentOperand);
  const prev = parseFloat(previousOperand);
  if (isNaN(prev) || isNaN(current)) return "";
  let computation = "";
  switch (operation) {
    case "+":
      computation = prev + current;
      break;
    case "-":
      computation = prev - current;
      break;
    case "x":
      computation = prev * current;
      break;
    case "÷":
      computation = prev / current;
      break;
  }
  return computation.toString();
}

const Calculator = () => {
  const [{ currentOperand, previousOperand, operation }, dispatch] = useReducer(
    reducer,
    {}
  );

  const button = {
    height: "50px",
    width: "50px",
    backgroundColor: "#171717",
    color: "#f1f1f1",
    borderRadius: "10%",
  };

  return (
    <>
      <div className=" text-center">
        <h1 className=" text-2xl font-bold">Grandis Wahyu Wardani</h1>
        <h2 className=" text-xl font-bold">Calculator App</h2>

        <div className=" flex justify-center">
          <div className=" w-[20%] h-[50%]  bg-[#121212] rounded-lg ">
            <div className="w-full py-8 px-6 ">
              <h2 className=" text-lg font-semibold text-right text-[#FBFBFB] tracking-wide">
                {previousOperand} {operation}
              </h2>
              <h2 className=" text-3xl font-semibold text-right text-[#FBFBFB] tracking-wide">
                {currentOperand}
              </h2>
            </div>
            <div className=" w-full bg-[#212328] py-5 rounded-lg flex flex-col justify-center items-center">
              <div className=" grid grid-cols-4 grid-flow-row gap-2">
                <button
                  type="button"
                  style={button}
                  onClick={() => dispatch({ type: ACTIONS.CLEAR })}
                >
                  AC
                </button>
                <button type="button" value="" style={button}
                
                onClick={() => dispatch({ type: ACTIONS.DELETE_DIGIT })}>
                  Del
                </button>
                <button type="button" value="" style={button}>
                  %
                </button>
                <OperationButton
                  operation="÷"
                  dispatch={dispatch}
                  style={button}
                />

                <DigitButton digit="7" dispatch={dispatch} style={button} />
                <DigitButton digit="8" dispatch={dispatch} style={button} />
                <DigitButton digit="9" dispatch={dispatch} style={button} />
                <OperationButton
                  operation="x"
                  dispatch={dispatch}
                  style={button}
                />
                <DigitButton digit="4" dispatch={dispatch} style={button} />
                <DigitButton digit="5" dispatch={dispatch} style={button} />
                <DigitButton digit="6" dispatch={dispatch} style={button} />
                <OperationButton
                  operation="-"
                  dispatch={dispatch}
                  style={button}
                />
                <DigitButton digit="3" dispatch={dispatch} style={button} />
                <DigitButton digit="2" dispatch={dispatch} style={button} />
                <DigitButton digit="1" dispatch={dispatch} style={button} />
                <OperationButton
                  operation="+"
                  dispatch={dispatch}
                  style={button}
                />
                <DigitButton digit="0" dispatch={dispatch} style={button} />
                <DigitButton digit="." dispatch={dispatch} style={button} />
                <button
                  className=" col-span-2 h-[50px] bg-[#514FFF] text-[#f1f1f1] text-lg rounded-[5%]"
                  onClick={() => dispatch({ type: ACTIONS.EVALUATE })}
                >
                  =
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Calculator;
