package com.smartstock.controller;

import com.smartstock.dto.PredictDto;
import com.smartstock.entity.Producto;
import com.smartstock.service.ProductoService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "*")
public class ProductoController {

    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Producto> listarProductos() {
        return service.listarProductos();
    }

    @PostMapping(value = "/predict", produces = "application/json")
    public String predecirStock(@RequestBody PredictDto request) {
        return service.predecirStock(request);
    }

    @PostMapping
    public ResponseEntity<Producto> crearProducto(@RequestBody Producto producto) {
        Producto nuevo = service.guardar(producto);
        return ResponseEntity.ok(nuevo);
    }

}