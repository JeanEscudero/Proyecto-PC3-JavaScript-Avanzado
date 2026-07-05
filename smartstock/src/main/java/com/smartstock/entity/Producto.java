package com.smartstock.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "producto")
public class Producto {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String nombre;
    private Double precio;
    
    @Column(name = "stock_actual")
    private Integer stockActual;
    
    @Column(name = "ventas7d")
    private Integer ventas7d;
    
    @Column(name = "descuento_pd") 
    private Integer descuentoPct;
    
    private Integer temporada;
    
    @Column(name = "dias_sin_reabastecer")
    private Integer diasSinReabastecer;
    
    @Column(name = "rating_produto") 
    private Double ratingProducto;
    
    private String sku;
}