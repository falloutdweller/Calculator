import {useContext} from "react";
import {CalculatorContext} from "../../utils/context.ts";

const CalculationDisplay = () => {
    const {calcString, displayExpression} = useContext(CalculatorContext);
    return (
        <div className="w-full text-slate-400 text-3xl tracking-widest break-all min-h-[5rem] flex items-center justify-end">
            {displayExpression || calcString || "0"}
        </div>
    );
};

export default CalculationDisplay;