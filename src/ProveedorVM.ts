import { AWS_Factory } from "./factories/AWS_Factory";
import { Azure_Factory } from "./factories/Azure_Factory";
import { GCP_Factory } from "./factories/GCP_Factory";
import { OnPremise_Factory } from "./factories/OnPremise_Factory";
import { VM } from "./models/VM";

export class ProveedorVM {
  aprovisionarVM(provider: string, spec: any): VM {
    switch (provider.toLowerCase()) {
      case "aws":
        return new AWS_Factory().crearVM(spec);
      case "azure":
        return new Azure_Factory().crearVM(spec);
      case "gcp":
        return new GCP_Factory().crearVM(spec);
      case "onpremise":
        return new OnPremise_Factory().crearVM(spec);
      default:
        throw new Error(`Proveedor no soportado: ${provider}`);
    }
  }
}
