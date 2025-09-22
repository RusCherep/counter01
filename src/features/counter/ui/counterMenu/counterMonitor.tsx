type CounterMonitorType = {
    maxValue: number
    maxValueReached: string
    value: number
    isSettingMode: boolean
}

export const CounterMonitor = ({maxValue,maxValueReached,value, isSettingMode}: CounterMonitorType) => {
    return (
        <div className={"CounterValues"}>
            {isSettingMode
                ? <div className={"CounterValues"}>
                    Enter values and press set
                </div>

                : <div className={"CounterValues"}>
                    <span>Max Value = {maxValue}</span>
                    <span className={maxValueReached}>{value}</span>

                </div>
            }
        </div>
    );
};

