import { GlobalResponse } from "../api/global-response";
import { ModelData } from "./model";

export interface GroupData extends GlobalResponse {
    name: string
    model: ModelData[]
}

