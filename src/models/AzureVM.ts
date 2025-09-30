import { VM } from "./VM";

export class AzureVM implements VM {
  id: string;
  estado: string;
  proveedor = "Azure";
  tamaño_maquina: string;
  resource_group: string;
  imagen: string;
  red_virtual: string;

  constructor(spec: any) {
    this.id = `azure-${Date.now()}`;
    this.estado = "running";
    this.tamaño_maquina = spec.tamaño_maquina;
    this.resource_group = spec.resource_group;
    this.imagen = spec.imagen;
    this.red_virtual = spec.red_virtual;
  }

  obtenerId() { return this.id; }
  obtenerEstado() { return this.estado; }
  obtenerProveedor() { return this.proveedor; }
}
