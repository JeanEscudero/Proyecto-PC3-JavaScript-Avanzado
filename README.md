obtenerProductos # 📦 SmartStock360 - Predicción de Demanda e Inventario

> Sistema inteligente de predicción de demanda para gestión de inventario
> **React + Spring Boot + Python FastAPI + Random Forest**

---

## 📋 Índice

- [Descripción](#descripción)
- [Arquitectura](#arquitectura)
- [Tecnologías](#tecnologías)
- [Variables de Entrada](#variables-de-entrada)
- [Predicciones y Decisiones](#predicciones-y-decisiones)
- [Instalación y Ejecución](#instalación-y-ejecución)
- [Endpoints](#endpoints)
- [Ejemplo de Petición](#ejemplo-de-petición)
- [Mejoras Implementadas](#mejoras-implementadas)
- [Equipo](#equipo)
- [Licencia](#licencia)

---

## 🎯 Descripción

**SmartStock360** es una solución web inteligente que predice la demanda de productos para optimizar la gestión de inventario. El sistema utiliza un modelo de **Random Forest** entrenado con datos sintéticos para clasificar la demanda en tres categorías:

| Clasificación | Decisión | Acción |
|---------------|----------|--------|
| 🔴 **DEMANDA_ALTA_REABASTECER** | Reabastecer urgentemente | Reabastecer en 48 horas |
| 🟡 **DEMANDA_MEDIA_MONITOREAR** | Monitorear | Seguimiento de ventas |
| 🟢 **DEMANDA_BAJA_OPTIMIZAR** | Optimizar | Evaluar promociones |

---

## 🏗️ Arquitectura

REACT (Puerto 5173) SPRING BOOT (Puerto 8080) │
│ ┌──────────────────┐ ┌──────────────────┐ │
│ │ Dashboard │ POST │ /api/productos/ │ │
│ │ Formulario │ ──────► │ predict │ │
│ │ Resultados │ │ │ │
│ └──────────────────┘ └────────┬─────────┘ │
│ ▲ │ │
│ │ │ POST │
│ │ ▼ │
│ │ ┌──────────────────┐ │
│ │ │ PYTHON API │ │
│ │ │ (Puerto 8001) │ │
│ │ │ /predict/ │ │
│ │ │ smart-stock │ │
│ │ └────────┬─────────┘ │
│ │ │ │
│ └─────────────────────────────────┘ │
│ Respuesta JSON con predicción │
│ │
│ 🔄 FUNCIONALIDADES PARALELAS │
│ ┌──────────────────┐ ┌──────────────────┐ │
│ │ Agregar │ POST │ /api/productos/ │ │
│ │ Producto │ ──────► │ (POST) │ ──────► MySQL │

## 🛠️ Tecnologías

| Capa | Tecnología | Versión |
|------|------------|---------|
| **Frontend** | React 18, Vite, Axios, TypeScript | React 18+ |
| **Backend** | Spring Boot, Java, Maven | Spring Boot 3.2+ |
| **IA/ML** | Python, FastAPI, scikit-learn, NumPy | FastAPI 0.115+ |
| **Base de Datos** | MySQL / H2 | MySQL 8.0+ |
| **Modelo** | RandomForestClassifier | scikit-learn 1.5.2 |

---

## 📊 Variables de Entrada

El modelo recibe 7 variables que reflejan la realidad del producto:

| Variable | Rango | Significado |
|----------|-------|-------------|
| **precio** | 1 – 5000 | Precio del producto en soles (S/) |
| **stock_actual** | 0 – 10000 | Unidades disponibles en inventario |
| **ventas_7d** | 0 – 5000 | Ventas de los últimos 7 días |
| **descuento_pct** | 0 – 90 | Descuento activo en porcentaje |
| **temporada** | 0 / 1 / 2 | 0=Normal, 1=Campaña, 2=Feriado/Alta Demanda |
| **dias_sin_reabastecer** | 0 – 120 | Días desde la última reposición |
| **rating_producto** | 1 – 5 | Valoración promedio del producto |

---

## 🎯 Predicciones y Decisiones

| Predicción | Decisión | Acción |
|------------|----------|--------|
| 🔴 **DEMANDA_ALTA_REABASTECER** | Reabastecer urgentemente | Reabastecer en 48 horas |
| 🟡 **DEMANDA_MEDIA_MONITOREAR** | Monitorear | Seguimiento de ventas |
| 🟢 **DEMANDA_BAJA_OPTIMIZAR** | Optimizar | Evaluar promociones |

---

## 🚀 Instalación y Ejecución

### Requisitos previos

- **Node.js** 18+ 
- **Java** 17+ (Spring Boot)
- **Python** 3.10+ 
- **MySQL** 8.0+ (o usar H2 en memoria)

---

### 1️⃣ Python - Modelo IA (Puerto 8001)

```bash
cd modelo-python
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Mac/Linux
pip install -r requirements.txt
uvicorn app:app --reload --port 8001


cd backend-springboot
mvn clean install
mvn spring-boot:run

cd frontend-react
npm install
npm run dev

## 📋 **Resumen de archivos**

| Archivo | Ubicación | Contenido |
|---------|-----------|-----------|
| `.gitignore` | Raíz del proyecto | Exclusiones para Git |
| `README.md` | Raíz del proyecto | Documentación completa |

---

⭐ ¡Si te fue útil este proyecto, no olvides dejar una estrella en GitHub!