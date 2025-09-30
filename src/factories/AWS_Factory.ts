import { AWSVM } from "../models/AWSVM";

export class AWS_Factory {
  crearVM(spec: any) {
    return new AWSVM(spec);
  }
}
