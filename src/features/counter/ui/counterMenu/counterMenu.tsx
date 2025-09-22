import {useEffect, useState} from "react";
import {CounterMonitor} from "./counterMonitor.tsx";
import {TemplateButton} from "../../../../common/templateButton/TemplateButton.tsx";



type Props = {
    // openSettings: (startValue: number, maxValue: number) => void
    maxValue: number
    startValue: number
    isSettingMode: boolean

}

export const CounterMenu = ({startValue, maxValue, isSettingMode}: Props) => {

    const [value, setValue] = useState(startValue)

    useEffect(() => {
        const savedValue = localStorage.getItem('currentValue')
        if (savedValue) {
            const newValue = JSON.parse(savedValue)
            setValue(newValue)
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('currentValue', JSON.stringify(value))
    }, [value])

    const disableIncButton = value === maxValue

    const disableResetButton = value === startValue

    const maxValueReached = value === maxValue ? "maxValue" : ""

    return (
        <div className={"Counter"}>

            <CounterMonitor maxValue={maxValue} maxValueReached={maxValueReached} value={value} isSettingMode={isSettingMode}/>

            <div className={"buttonContainer"}>
                <TemplateButton title={"inc"} disable={disableIncButton} onClick={() => {
                    setValue(value + 1)
                }}/>
                <TemplateButton title={"reset"} disable={disableResetButton} onClick={() => setValue(startValue)}/>

                {/*<TemplateButton title={"set"} onClick={() => openSettings(value, maxValue)}/>*/}
            </div>
        </div>
    );
};

