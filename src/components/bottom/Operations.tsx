import {useContext, useState} from "react";
import {CalculatorContext} from "../../utils/context.ts";
import type {ExpressionOptions} from "../../utils/types";
import {basicCalc} from "./basicCalc.ts";

const Operations = () => {
    const {calcString, setCalcString, setAnswer, setDisplayExpression} = useContext(CalculatorContext);
    const [x, setX] = useState<number | null>(null);
    const [y, setY] = useState<number | null>(null);
    const [action, setAction] = useState<string>("");

    // const operations = ["( )", "=", "÷", "x", "-", "+"];
    const leftInputSide = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "±", "0", "."];

    const getCurrentInputFloat = (input?: string) => {
        const value = input ?? calcString;
        if (value === "" || value === "-" || value === ".") {
            return NaN;
        }
        return parseFloat(value);
    };

    const formatNumberToString = (value: number | null | undefined) => {
        if (value === null || value === undefined) return "";
        if (Number.isNaN(value)) return "ERR";
        return value.toString();
    };

    const formatExpression = ({
        input = calcString,
        xValue = x,
        yValue = y,
        actionValue = action,
    }: ExpressionOptions = {}) => {
        if (actionValue && xValue !== null) {
            const lhs = formatNumberToString(xValue) || "0"; //left hand side
            const rhs = input || formatNumberToString(yValue); //right hand side
            return rhs ? `${lhs} ${actionValue} ${rhs}` : `${lhs} ${actionValue}`;
        }
        return input || formatNumberToString(xValue) || "0";
    };

    const showExpression = (options?: ExpressionOptions) => {
        setDisplayExpression(formatExpression(options));
    };

    const handleNumberClick = (value: string) => {
        // Toggle sign
        if (value === "±") {
            if (!calcString) return;
            const next = calcString.startsWith("-") ? calcString.slice(1) : `-${calcString}`;
            setCalcString(next);
            const parsed = getCurrentInputFloat(next);
            const numeric = Number.isNaN(parsed) ? null : parsed;

            if (action) {
                setY(numeric);
                if (x !== null && numeric !== null) {
                    setAnswer(basicCalc(x, action, numeric));
                } else if (x !== null && numeric === null) {
                    setAnswer(x);
                }
                showExpression({input: next, yValue: numeric});
            } else {
                setX(numeric);
                showExpression({input: next, xValue: numeric});
            }
            return;
        }

        // Prevent multiple decimals in the same number
        if (value === "." && calcString.includes(".")) {
            return;
        }

        const next = calcString + value;
        setCalcString(next);
        const parsed = getCurrentInputFloat(next);
        const numeric = Number.isNaN(parsed) ? null : parsed;

        if (action) {
            setY(numeric);
            if (x !== null && numeric !== null) {
                setAnswer(basicCalc(x, action, numeric));
            }
            showExpression({input: next, yValue: numeric});
        } else {
            setX(numeric);
            showExpression({input: next, xValue: numeric});
        }
    };

    const handleOperationClick = (op: string) => {
        // If we already have an operation and y, compute first (chained operations)
        if (action && x !== null && y !== null) {
            const result = basicCalc(x, action, y);
            setAnswer(result);
            setX(result);
            setY(null);
            setCalcString("");
            setAction(op);
            showExpression({input: "", xValue: result, actionValue: op, yValue: null});
            return;
        }

        let nextX = x;

        // If x is not yet set, derive it from current input
        if (nextX === null) {
            const current = getCurrentInputFloat();
            if (!Number.isNaN(current)) {
                setX(current);
                nextX = current;
            } else {
                return;
            }
        }

        setCalcString("");
        setAction(op);
        showExpression({input: "", xValue: nextX, actionValue: op, yValue: null});
    };

    const handleEqualSignClick = () => {
        if (!action || x === null) return;

        let currentY = y;
        if (currentY === null) {
            const input = getCurrentInputFloat();
            if (Number.isNaN(input)) return;
            currentY = input;
        }

        const previousX = x;
        const previousAction = action;

        const result = basicCalc(x, action, currentY);
        setAnswer(result);
        setX(result);
        setY(null);
        setAction("");

        if (!Number.isNaN(result)) {
            const resultText = formatNumberToString(result);
            setCalcString(resultText);
            setDisplayExpression(
                `${formatNumberToString(previousX) || "0"} ${previousAction} ${formatNumberToString(currentY) || "0"} = ${resultText}`
            );
        } else {
            setCalcString("ERR");
            setDisplayExpression(
                `${formatNumberToString(previousX) || "0"} ${previousAction} ${formatNumberToString(currentY) || "0"} = ERR`
            );
        }
    };

    const add = () => handleOperationClick("+");
    const subtract = () => handleOperationClick("-");
    const multiply = () => handleOperationClick("*");
    const divide = () => handleOperationClick("/");

    const clearCalc = () => {
        setAnswer(0);
        setCalcString("");
        setAction("");
        setX(null);
        setY(null);
        setDisplayExpression("0");
    };

    const deleteLastChar = () => {
        if (!calcString) {
            showExpression({input: ""});
            return;
        }

        const next = calcString.slice(0, -1);
        setCalcString(next);

        const parsed = getCurrentInputFloat(next);
        const numeric = Number.isNaN(parsed) ? null : parsed;

        if (action) {
            setY(numeric);
            if (x !== null) {
                setAnswer(numeric === null ? x : basicCalc(x, action, numeric));
            }
            showExpression({input: next, yValue: numeric});
        } else {
            setX(numeric);
            showExpression({input: next, xValue: numeric, actionValue: ""});
        }
    };

    return (
        <div className={"grid grid-cols-5"}>
            <div className={"col-span-3 grid grid-cols-3"}>
                {leftInputSide.map((number) => (
                    <button key={number} onClick={() => {
                        handleNumberClick(number);
                    }}>{number}</button>
                ))}
            </div>
            <div className={"col-span-2 grid grid-cols-2"}>
                <button onClick={() => clearCalc()}>AC</button>
                <button onClick={() => deleteLastChar()}>⌫</button>
                {/*<button onClick={() => }>( )</button>*/}
                <button onClick={() => add()}>+</button>
                <button onClick={() => subtract()}>-</button>
                <button onClick={() => multiply()}>x</button>
                <button onClick={() => divide()}>÷</button>
                <button className={"col-span-2"} onClick={() => handleEqualSignClick()}>=</button>
            </div>
        </div>
    );
};

export default Operations;