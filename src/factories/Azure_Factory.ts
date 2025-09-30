import { AzureVM } from "../models/AzureVM";

export class Azure_Factory {
  crearVM(spec: any) {
    return new AzureVM(spec);
  }
}
