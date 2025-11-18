import CalculationDisplay from "./CalculationDisplay.tsx";
import Answer from "./Answer.tsx";

const Display = () => {
    return (
        <div className="w-full bg-slate-900 text-white px-4 py-3 flex flex-col gap-1 items-end">
            <CalculationDisplay/>
            <Answer/>
        </div>
    );
};

export default Display;