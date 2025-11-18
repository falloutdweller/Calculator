import * as React from "react";

export interface CalculatorContextValue {
    calcString: string,
    setCalcString: React.Dispatch<React.SetStateAction<string>>,
    answer: number,
    setAnswer: React.Dispatch<React.SetStateAction<number>>,
    displayExpression: string,
    setDisplayExpression: React.Dispatch<React.SetStateAction<string>>
}

export interface ExpressionOptions{
    input?: string;
    xValue?: number | null;
    yValue?: number | null;
    actionValue?: string;
}