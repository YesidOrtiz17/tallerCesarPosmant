const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());


let productos = [];

app.get("/api/productos", (req, res) => {
  res.json(productos);
});


app.post("/api/productos", (req, res) => {
  const nuevo = { id: Date.now(), ...req.body };
  productos.push(nuevo);
  res.json({ mensaje: "Producto agregado", producto: nuevo });
});

app.put("/api/productos/:id", (req, res) => {
  const { id } = req.params;
  const index = productos.findIndex((p) => p.id == id);
  if (index === -1) return res.status(404).json({ mensaje: "No encontrado" });

  productos[index] = { ...productos[index], ...req.body };
  res.json({ mensaje: "Producto actualizado", producto: productos[index] });
});


app.delete("/api/productos/:id", (req, res) => {
  const { id } = req.params;
  const index = productos.findIndex((p) => p.id == id);
  if (index === -1) return res.status(404).json({ mensaje: "No encontrado" });

  productos.splice(index, 1);
  res.json({ mensaje: "Producto Eliminado" });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}/api/productos`);
});
