import { OnPremiseVM } from "../models/OnPremiseVM";

export class OnPremise_Factory {
  crearVM(spec: any) {
    return new OnPremiseVM(spec);
  }
}
