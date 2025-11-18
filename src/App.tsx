import './App.css'
import {useState} from "react";
import {CalculatorContext} from "./utils/context.ts";
import Display from "./components/top/Display.tsx";
import Operations from "./components/bottom/Operations.tsx";

function App() {
    const [calcString, setCalcString] = useState<string>("");
    const [answer, setAnswer] = useState<number>(0);
    const [displayExpression, setDisplayExpression] = useState<string>("0");
    return (
        <div className={"flex flex-col"}>
            <CalculatorContext.Provider value={{calcString, setCalcString, answer, setAnswer, displayExpression, setDisplayExpression}}>
                <Display/>
                <Operations/>
            </CalculatorContext.Provider>
        </div>
    );
}

export default App
