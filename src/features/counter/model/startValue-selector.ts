import type {RootState} from "../../../app/store.ts";

export const selectStartValue = (state:RootState)=>state.counter.startValue