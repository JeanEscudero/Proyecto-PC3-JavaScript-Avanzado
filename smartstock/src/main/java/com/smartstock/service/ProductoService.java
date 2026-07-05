package com.smartstock.service;

import com.smartstock.dto.PredictDto;
import com.smartstock.entity.Producto;
import com.smartstock.repository.ProductoRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
public class ProductoService {

    private final ProductoRepository repository;
    private final RestTemplate restTemplate;

    public ProductoService(ProductoRepository repository) {
        this.repository = repository;
        this.restTemplate = new RestTemplate();
    }

    public List<Producto> listarProductos() {
        return repository.findAll();
    }

    public String predecirStock(PredictDto request) {
        return restTemplate.postForObject("http://127.0.0.1:8001/predict/smart-stock", request, String.class);
    }

    public Producto guardar(Producto producto) {
        return repository.save(producto);
    }
}