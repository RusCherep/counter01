import {useEffect, useState} from 'react';
import './App.css';
import {CounterSettings} from "../features/counter/ui/counterSettings/counterSettings.tsx";
import {CounterMenu} from "../features/counter/ui/counterMenu/counterMenu.tsx";
import {selectStartValue} from "../features/counter/model/startValue-selector.ts";
import {useAppSelector} from "../common/hooks/useAppSelector.ts";
import {selectMaxValue} from "../features/counter/model/maxValue-selector.ts";
import {useAppDispatch} from "../common/hooks/useAppDispatch.ts";
import {setMaxValueAC, setStartValueAC} from "../features/counter/model/counter-reducer.ts";


function App() {

    const dispatch = useAppDispatch()

    const counterStartValue = useAppSelector(selectStartValue)

    const counterMaxValue = useAppSelector(selectMaxValue)


    const [isSettingMode, setIsSettingMode] = useState(false)


    const openCounter = (startValue: number, maxValue: number) => {
        dispatch(setMaxValueAC(maxValue))
        // setMaxValue(maxValue)
        // setStartValue(startValue)
        dispatch(setStartValueAC(startValue))
        setIsSettingMode(false)
    }

    const openSettingMode = () => {
        setIsSettingMode(true)
    }

    // const [maxValue, setMaxValue] = useState(0)

    // const [startValue, setStartValue] = useState(0)


    // take values

    useEffect(() => {
        const savedValue = localStorage.getItem('currentStartValue')
        if (savedValue) {
            const newValue = JSON.parse(savedValue)
            // setStartValue(newValue)
            dispatch(setStartValueAC(newValue))
        }

        const savedMaxValue = localStorage.getItem('currentMaxValue')
        if (savedMaxValue) {
            const newValue = JSON.parse(savedMaxValue)
            dispatch(setMaxValueAC(newValue))
        }
    }, [dispatch]);

    // set start value

    useEffect(() => {
        localStorage.setItem('currentStartValue', JSON.stringify(counterStartValue))

    }, [counterStartValue])

    // set max value

    useEffect(() => {
        localStorage.setItem('currentMaxValue', JSON.stringify(counterMaxValue))

    }, [counterMaxValue])


    return (
        <div className="App">

            <CounterSettings goToCounter={openCounter} counterMaxValue={counterMaxValue}
                             counterStartValue={counterStartValue} setIsSettingMode={openSettingMode}/>
            <CounterMenu maxValue={counterMaxValue} startValue={counterStartValue} isSettingMode={isSettingMode}/>
        </div>
    );
}

export default App;
