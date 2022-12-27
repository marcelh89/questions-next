import {atom} from "jotai";
import {Answer} from "../types/Questions";

export const answersAtom = atom({} as {[id: number]: Answer})