import {createAction, createReducer} from "@reduxjs/toolkit";

export type CounterState = {
    maxValue: number;
    startValue: number;
}
export const getInitialState = (): CounterState=>{
    try{
        const savedStart = localStorage.getItem('currentStartValue')
        const savedMax = localStorage.getItem('currentMaxValue')

        return {
            maxValue: savedMax ? JSON.parse(savedMax) : 10,
            startValue: savedStart ? JSON.parse(savedStart): 0
        }

    }catch(error){
        console.error('Error loading state from localStorage:', error);
        return { startValue: 0, maxValue: 10 };
    }
}

const initialState : CounterState = getInitialState()

export const setStartValueAC = createAction<number>('counter/setStartValue')
export const setMaxValueAC = createAction<number>('counter/setMaxValue')


export const counterReducer = createReducer(initialState, builder => {
    builder
        .addCase(setStartValueAC,(state, action)=>{
            state.startValue = action.payload
        } )
        .addCase(setMaxValueAC,(state,action)=>{
            state.maxValue = action.payload
    })
})