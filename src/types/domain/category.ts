import { GlobalResponse } from "../api/global-response";
import { ModelData } from "./model";

export interface CategoryData extends GlobalResponse {
    name: string
    model: ModelData[]
}