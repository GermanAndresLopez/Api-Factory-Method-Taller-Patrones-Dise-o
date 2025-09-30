export interface VM {
  id: string;
  estado: string;
  proveedor: string;
  obtenerId(): string;
  obtenerEstado(): string;
  obtenerProveedor(): string;
}
