import { VM } from "./VM";

export class OnPremiseVM implements VM {
  id: string;
  estado: string;
  proveedor = "OnPremise";
  recurso_cpu: string;
  ram: number;
  disco: string;
  red_fisica: string;

  constructor(spec: any) {
    this.id = `onprem-${Date.now()}`;
    this.estado = "running";
    this.recurso_cpu = spec.recurso_cpu;
    this.ram = spec.ram;
    this.disco = spec.disco;
    this.red_fisica = spec.red_fisica;
  }

  obtenerId() { return this.id; }
  obtenerEstado() { return this.estado; }
  obtenerProveedor() { return this.proveedor; }
}
