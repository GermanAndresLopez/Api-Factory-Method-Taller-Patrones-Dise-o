import { VM } from "./VM";

export class AWSVM implements VM {
  id: string;
  estado: string;
  proveedor = "AWS";
  instancia: string;
  region: string;
  vpc: boolean;
  ami: string;

  constructor(spec: any) {
    this.id = `aws-${Date.now()}`;
    this.estado = "running";
    this.instancia = spec.instancia;
    this.region = spec.region;
    this.vpc = spec.vpc;
    this.ami = spec.ami;
  }

  obtenerId() { return this.id; }
  obtenerEstado() { return this.estado; }
  obtenerProveedor() { return this.proveedor; }
}
