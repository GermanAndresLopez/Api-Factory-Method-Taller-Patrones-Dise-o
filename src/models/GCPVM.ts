import { VM } from "./VM";

export class GCPVM implements VM {
  id: string;
  estado: string;
  proveedor = "GCP";
  machine_type: string;
  zona: string;
  disco_base: string;
  proyecto: string;

  constructor(spec: any) {
    this.id = `gcp-${Date.now()}`;
    this.estado = "running";
    this.machine_type = spec.machine_type;
    this.zona = spec.zona;
    this.disco_base = spec.disco_base;
    this.proyecto = spec.proyecto;
  }

  obtenerId() { return this.id; }
  obtenerEstado() { return this.estado; }
  obtenerProveedor() { return this.proveedor; }
}
