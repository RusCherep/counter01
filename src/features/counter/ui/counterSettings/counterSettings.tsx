import {type ChangeEvent, useState} from "react";
import {TemplateButton} from "../../../../common/templateButton/TemplateButton.tsx";


type CounterSettingsType = {
    counterStartValue: number
    counterMaxValue: number
    setIsSettingMode: () => void
    goToCounter: (startValue: number, maxValue: number) => void
}

export const CounterSettings = ({
                                    counterMaxValue,
                                    counterStartValue,
                                    goToCounter,
                                    setIsSettingMode
                                }: CounterSettingsType) => {

    const [maxValue, setMaxValue] = useState(counterMaxValue)

    const [startValue, setStartValue] = useState(counterStartValue)

    const setMaxValueHandler = (e: ChangeEvent<HTMLInputElement>) => {
        setMaxValue(Number(e.currentTarget.value))
        setIsSettingMode()
        //code
    }
    const setStartValueHandler = (e: ChangeEvent<HTMLInputElement>) => {

        setStartValue(Number(e.currentTarget.value))
        setIsSettingMode()
    }

    const disableSetHandler = startValue >= maxValue

    return (
        <div className={"Counter"}>
            <div className={"CounterValues"}>
                <div><span>Max value</span><input className={"CounterInput"} type={"number"} value={maxValue}
                                                  onChange={setMaxValueHandler}/></div>
                <div><span>Start value</span><input className={"CounterInput"} type={"number"} value={startValue}
                                                    onChange={setStartValueHandler}/>
                </div>

                <div className={"buttonContainer"}>
                    <TemplateButton title={"set"} disable={disableSetHandler}
                                    onClick={() => goToCounter(startValue, maxValue)}/>
                </div>
            </div>
        </div>
    )
}

