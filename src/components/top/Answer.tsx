import {useContext} from "react";
import {CalculatorContext} from "../../utils/context.ts";

const Answer = () => {
    const {answer} = useContext(CalculatorContext);
    return (
        <div className="w-full text-6xl font-semibold tracking-tight text-white min-h-[10rem] flex items-center justify-end">
            {answer}
        </div>
    );
};

export default Answer;