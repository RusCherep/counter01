import type {RootState} from "../../../app/store.ts";

export const selectMaxValue = (state:RootState)=>state.counter.maxValue