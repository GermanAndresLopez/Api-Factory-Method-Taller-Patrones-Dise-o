import { GCPVM } from "../models/GCPVM";

export class GCP_Factory {
  crearVM(spec: any) {
    return new GCPVM(spec);
  }
}
