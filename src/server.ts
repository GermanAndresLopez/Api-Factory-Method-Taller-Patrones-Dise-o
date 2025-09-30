import express from "express";
import { ProveedorVM } from "./ProveedorVM";

const app = express();
app.use(express.json());

const proveedorVM = new ProveedorVM();

app.post("/aprovisionar", (req, res) => {
  try {
    const { provider, spec } = req.body;
    const vm = proveedorVM.aprovisionarVM(provider, spec);
    res.status(201).json({
      status: "success",
      id: vm.obtenerId(),
      estado: vm.obtenerEstado(),
      proveedor: vm.obtenerProveedor(),
    });
  } catch (err: any) {
    res.status(400).json({
      status: "error",
      message: err.message,
    });
  }
});

app.listen(3000, () => {
  console.log(" API de Aprovisionamiento corriendo en http://localhost:3000");
});
