import { useContext, createContext, useState } from "react";

const BudgetContext = createContext(null);

function BudgetProvider({ children }) {
    const defaultBudget = false;
    const [budget, setBudget] = useState(defaultBudget);

    return <BudgetContext.Provider value={{ budget, setBudget }}>
        {children}
    </BudgetContext.Provider>
}

function useBudget() {
    const context = useContext(BudgetContext);
    return context
}

export { BudgetProvider, useBudget }