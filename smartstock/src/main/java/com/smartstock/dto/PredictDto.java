package com.smartstock.dto;

import lombok.Data;

@Data
public class PredictDto {
    private Double precio;
    private Integer stock_actual;
    private Integer ventas_7d;
    private Double descuento_pct;
    private Integer temporada;
    private Integer dias_sin_reabastecer;
    private Double rating_producto;
}