// Script de seed: limpia la base de datos y crea usuarios, productos, clientes y ventas de prueba.
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import dotenv from "dotenv";
import mongoose from "mongoose";

import Usuario from "../src/models/Usuario.js";
import Producto from "../src/models/Producto.js";
import Cliente from "../src/models/Cliente.js";
import Venta from "../src/models/Venta.js";

dotenv.config();
console.log("URI:", process.env.MONGODB_URI);

const ejecutarSeed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.warn("ADVERTENCIA: se limpiarán las colecciones existentes.");

    await Promise.all([
      Usuario.deleteMany(),
      Producto.deleteMany(),
      Cliente.deleteMany(),
      Venta.deleteMany(),
    ]);

    const admin = await Usuario.create({
      nombre: "Administrador TechStore",
      email: "admin@techstore.com",
      password: "admin123",
      rol: "admin",
    });

    const vendedor = await Usuario.create({
      nombre: "Vendedor TechStore",
      email: "vendedor@techstore.com",
      password: "vendedor123",
      rol: "vendedor",
    });

    const productos = await Producto.insertMany(
      [
        ["Laptop Pro 14", 23500, 12, "Computación"],
        ["Mouse Gamer RGB", 650, 30, "Gaming"],
        ["Teclado Mecánico", 1450, 18, "Gaming"],
        ["Audífonos Bluetooth", 1200, 4, "Audio"],
        ["Monitor 27 pulgadas", 5200, 8, "Computación"],
        ["SSD 1TB", 1800, 25, "Computación"],
        ["Cable USB-C", 180, 50, "Accesorios"],
        ["Smartwatch Fit", 3100, 10, "Electrónica"],
        ["Bocina Portátil", 2100, 6, "Audio"],
        ["Webcam HD", 980, 3, "Accesorios"],
        ["Tablet 10 pulgadas", 7600, 7, "Electrónica"],
        ["Router WiFi 6", 2400, 9, "Electrónica"],
        ["Control Gamer", 1350, 15, "Gaming"],
        ["Memoria RAM 16GB", 1500, 20, "Computación"],
        ["Hub USB", 450, 2, "Accesorios"],
      ].map(([nombre, precio, stock, categoria]) => ({
        nombre,
        descripcion: `Producto de ejemplo: ${nombre}`,
        precio,
        stock,
        categoria,
      }))
    );

    const clientes = await Cliente.insertMany(
      Array.from({ length: 8 }, (_, i) => ({
        nombre: `Cliente ${i + 1}`,
        email: `cliente${i + 1}@mail.com`,
        telefono: `555-000-${1000 + i}`,
        direccion: {
          calle: `Calle ${i + 1}`,
          ciudad: "Mazatlán",
          estado: "Sinaloa",
          cp: "82000",
        },
        rfc: `RFC${i + 1}TEST`,
      }))
    );

    for (let i = 0; i < 10; i++) {
      const p1 = productos[i % productos.length];
      const p2 = productos[(i + 4) % productos.length];

      await Venta.create({
        cliente: clientes[i % clientes.length]._id,
        vendedor: i % 2 ? vendedor._id : admin._id,
        fecha: new Date(Date.now() - i * 86400000 * 3),
        metodoPago: ["Efectivo", "Tarjeta", "Transferencia"][i % 3],
        productos: [
          {
            producto: p1._id,
            nombre: p1.nombre,
            cantidad: 1 + (i % 3),
            precioUnitario: p1.precio,
            subtotal: p1.precio,
          },
          {
            producto: p2._id,
            nombre: p2.nombre,
            cantidad: 1,
            precioUnitario: p2.precio,
            subtotal: p2.precio,
          },
        ],
      });
    }

    console.log("Seed completado: 2 usuarios, 15 productos, 8 clientes, 10 ventas.");
    console.log("Admin: admin@techstore.com / admin123");
    console.log("Vendedor: vendedor@techstore.com / vendedor123");

    process.exit(0);
  } catch (error) {
    console.error("Error al poblar BD:", error.message);
    process.exit(1);
  }
};

ejecutarSeed();
