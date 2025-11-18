import {createContext} from "react";
import type {CalculatorContextValue} from "./types";

export const CalculatorContext = createContext<CalculatorContextValue>({
    calcString: "",
    setCalcString: () => {},
    answer: 0,
    setAnswer: () => {},
    displayExpression: "",
    setDisplayExpression: () => {},
    }
);