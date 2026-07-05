import { useState, useEffect } from 'react';
import { predecirDemanda, obtenerProductos } from './services/api';
import AgregarProductoModal from './components/AgregarProductoModal';

function App() {
  const [productos, setProductos] = useState<any[]>([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState<any>(null);
  const [resultado, setResultado] = useState<any>(null);
  const [cargando, setCargando] = useState(false);
  const [mostrarModal, setMostrarModal] = useState(false);

  // Estado del formulario (editable)
  const [formulario, setFormulario] = useState({
    precio: 129.90,
    stock_actual: 80,
    ventas_7d: 420,
    descuento_pct: 20,
    temporada: 2,
    dias_sin_reabastecer: 18,
    rating_producto: 4.6
  });

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {
    try {
      const data = await obtenerProductos();
      setProductos(data);
      if (data.length > 0) {
        seleccionarProducto(data[0]);
      }
    } catch (error) {
      console.error("Error al cargar productos", error);
    }
  };

  // Seleccionar producto y cargar sus datos al formulario
  const seleccionarProducto = (producto: any) => {
    setProductoSeleccionado(producto);
    setFormulario({
      precio: producto.precio,
      stock_actual: producto.stockActual || producto.stock_actual || 0,
      ventas_7d: producto.ventas7d || producto.ventas_7d || 0,
      descuento_pct: producto.descuentoPct || producto.descuento_pct || 0,
      temporada: producto.temporada || 0,
      dias_sin_reabastecer: producto.diasSinReabastecer || producto.dias_sin_reabastecer || 0,
      rating_producto: producto.ratingProducto || producto.rating_producto || 0
    });
    setResultado(null);
  };

  const manejarCambioFormulario = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormulario({
      ...formulario,
      [name]: parseFloat(value)
    });
  };

  const manejarPrediccion = async () => {
    setCargando(true);
    try {
      const data = await predecirDemanda(formulario);
      setResultado(data);
    } catch (error) {
      console.error("Error al predecir", error);
    } finally {
      setCargando(false);
    }
  };

  const obtenerDecision = (prediccion: string) => {
    if (prediccion === "DEMANDA_ALTA_REABASTECER") return "Reabastecer urgentemente";
    if (prediccion === "DEMANDA_MEDIA_MONITOREAR") return "Monitorear stock";
    return "Reducir compra";
  };

  const obtenerColorDecision = (prediccion: string) => {
    if (prediccion === "DEMANDA_ALTA_REABASTECER") return "#DC2626";
    if (prediccion === "DEMANDA_MEDIA_MONITOREAR") return "#F59E0B";
    return "#059669";
  };

  // Formatear predicción para mostrar
  const formatearPrediccion = (pred: string) => {
    switch (pred) {
      case 'DEMANDA_ALTA_REABASTECER': return '🔴 ALTA: REABASTECER';
      case 'DEMANDA_MEDIA_MONITOREAR': return '🟡 MEDIA: MONITOREAR';
      case 'DEMANDA_BAJA_OPTIMIZAR': return '🟢 BAJA: OPTIMIZAR';
      default: return pred;
    }
  };

  return (
    <>
      <style>{`
        body {
          font-family: 'Inter', sans-serif;
          background: linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%);
          color: #334155;
          min-height: 100vh;
          position: relative;
          overflow-x: hidden;
        }
        .bg-blur-1 {
          position: absolute;
          top: -100px;
          left: -100px;
          width: 500px;
          height: 500px;
          background: rgba(37, 99, 235, 0.12);
          filter: blur(80px);
          border-radius: 50%;
          z-index: 0;
          pointer-events: none;
        }
        .bg-blur-2 {
          position: absolute;
          top: 40%;
          right: -150px;
          width: 600px;
          height: 600px;
          background: rgba(30, 58, 138, 0.08);
          filter: blur(100px);
          border-radius: 50%;
          z-index: 0;
          pointer-events: none;
        }
        .content-container {
          position: relative;
          z-index: 1;
        }
        .saas-card {
          background: #ffffff;
          border-radius: 16px;
          border: 1px solid rgba(226, 232, 240, 0.8);
          box-shadow: 0 4px 15px -5px rgba(0, 0, 0, 0.05);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .saas-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px -10px rgba(37, 99, 235, 0.12);
        }
        .btn-modern {
          background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%);
          border: none;
          border-radius: 10px;
          color: white;
          font-weight: 600;
          padding: 10px 16px;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
          transition: all 0.2s ease;
        }
        .btn-modern:hover {
          background: linear-gradient(135deg, #1D4ED8 0%, #1E40AF 100%);
          box-shadow: 0 6px 16px rgba(37, 99, 235, 0.35);
          transform: translateY(-1px);
          color: white;
        }
        .btn-modern:active {
          transform: translateY(1px);
        }
        .btn-modern:disabled {
          background: #94A3B8;
          cursor: not-allowed;
          box-shadow: none;
          transform: none;
        }
        .badge-param {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          color: #475569;
          border-radius: 8px;
          padding: 6px 10px;
          font-size: 0.8rem;
          font-weight: 500;
        }
        .badge-param input, .badge-param select {
          border: none;
          background: transparent;
          font-weight: 600;
          color: #1E293B;
          width: 80px;
          text-align: right;
          font-size: 0.8rem;
          padding: 2px 4px;
        }
        .badge-param input:focus, .badge-param select:focus {
          outline: 2px solid #2563EB;
          border-radius: 4px;
        }
        .table-custom {
          border-collapse: separate;
          border-spacing: 0;
          width: 100%;
        }
        .table-custom thead th {
          background-color: #2563EB;
          color: white;
          font-weight: 600;
          padding: 12px 16px;
          border: none;
          font-size: 0.9rem;
        }
        .table-custom thead th:first-child {
          border-top-left-radius: 12px;
        }
        .table-custom thead th:last-child {
          border-top-right-radius: 12px;
        }
        .table-custom tbody tr {
          transition: background-color 0.2s ease;
          cursor: pointer;
        }
        .table-custom tbody tr:nth-child(even) {
          background-color: #F8FAFC;
        }
        .table-custom tbody tr:hover {
          background-color: #EFF6FF;
        }
        .table-custom tbody tr.seleccionado {
          background-color: #DBEAFE !important;
          border-left: 3px solid #2563EB;
        }
        .table-custom tbody td {
          padding: 12px 16px;
          vertical-align: middle;
          border-bottom: 1px solid #F1F5F9;
          font-size: 0.9rem;
        }
        .confianza-barra {
          height: 6px;
          background: #E2E8F0;
          border-radius: 3px;
          overflow: hidden;
          margin-top: 4px;
        }
        .confianza-barra-inner {
          height: 100%;
          border-radius: 3px;
          transition: width 0.5s ease;
        }
        /* Estilos para el botón de agregar */
        .btn-agregar {
          background: #2563EB;
          color: white;
          border: none;
          padding: 6px 16px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.85rem;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .btn-agregar:hover {
          background: #1D4ED8;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
          color: white;
        }
      `}</style>

      <div className="bg-blur-1"></div>
      <div className="bg-blur-2"></div>

      <div className="container content-container py-3">
        <div className="text-center mb-4">
          <h2 className="fw-bold text-dark mb-0" style={{ letterSpacing: '-0.02em' }}>
            SmartStock<span style={{ color: '#2563EB' }}>360</span>
          </h2>
        </div>

        <div className="row g-3 mb-4">
          {/* Panel Izquierdo - Formulario Editable */}
          <div className="col-lg-5">
            <div className="saas-card p-3 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center">
                    <div className="bg-primary text-white rounded-3 p-2 me-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px', fontSize: '1.2rem' }}>
                      <i className="bi bi-box-seam"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold text-dark mb-1">
                        {productoSeleccionado?.nombre || 'Selecciona un producto'}
                      </h6>
                      <span className="badge bg-success bg-opacity-10 text-success" style={{ fontSize: '0.7rem' }}>
                        {productoSeleccionado?.sku || 'SKU: ---'}
                      </span>
                    </div>
                  </div>
                  <span className="fs-5 fw-bold text-primary">S/{formulario.precio}</span>
                </div>

                <div className="d-grid gap-2 mb-3">
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-cash text-primary me-2"></i> Precio (S/)</span>
                    <input
                      type="number"
                      name="precio"
                      value={formulario.precio}
                      onChange={manejarCambioFormulario}
                      min="1"
                      max="5000"
                      step="0.1"
                    />
                  </div>
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-layers text-primary me-2"></i> Stock</span>
                    <input
                      type="number"
                      name="stock_actual"
                      value={formulario.stock_actual}
                      onChange={manejarCambioFormulario}
                      min="0"
                      max="10000"
                    />
                  </div>
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-cart-check text-primary me-2"></i> Ventas 7d</span>
                    <input
                      type="number"
                      name="ventas_7d"
                      value={formulario.ventas_7d}
                      onChange={manejarCambioFormulario}
                      min="0"
                      max="5000"
                    />
                  </div>
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-tag text-primary me-2"></i> Descuento %</span>
                    <input
                      type="number"
                      name="descuento_pct"
                      value={formulario.descuento_pct}
                      onChange={manejarCambioFormulario}
                      min="0"
                      max="90"
                      step="0.1"
                    />
                  </div>
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-calendar-event text-primary me-2"></i> Temporada</span>
                    <select
                      name="temporada"
                      value={formulario.temporada}
                      onChange={manejarCambioFormulario}
                      style={{ width: '100px' }}
                    >
                      <option value="0">Normal</option>
                      <option value="1">Campaña</option>
                      <option value="2">Feriado</option>
                    </select>
                  </div>
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-clock text-primary me-2"></i> Días sin repo</span>
                    <input
                      type="number"
                      name="dias_sin_reabastecer"
                      value={formulario.dias_sin_reabastecer}
                      onChange={manejarCambioFormulario}
                      min="0"
                      max="120"
                    />
                  </div>
                  <div className="badge-param d-flex justify-content-between align-items-center">
                    <span><i className="bi bi-star text-primary me-2"></i> Rating</span>
                    <input
                      type="number"
                      name="rating_producto"
                      value={formulario.rating_producto}
                      onChange={manejarCambioFormulario}
                      min="1"
                      max="5"
                      step="0.1"
                    />
                  </div>
                </div>
              </div>

              <button className="btn btn-modern w-100" onClick={manejarPrediccion} disabled={cargando}>
                <i className="bi bi-lightning-charge-fill me-2"></i>
                {cargando ? 'Procesando...' : 'Ejecutar Predicción IA'}
              </button>
            </div>
          </div>

          {/* Panel Derecho - Resultados */}
          <div className="col-lg-7">
            {resultado ? (
              <div className="saas-card p-3 h-100 border-primary" style={{ backgroundColor: '#FAFCFF' }}>
                <div className="d-flex align-items-center justify-content-between border-bottom pb-2 mb-3">
                  <div>
                    <span className="badge bg-primary px-2 py-1 rounded-pill mb-1" style={{ fontSize: '0.7rem' }}>
                      <i className="bi bi-robot me-1"></i> Análisis Completado
                    </span>
                    <h5 className="fw-bold text-dark mb-0">Resultados de Inteligencia de Negocio</h5>
                  </div>
                </div>

                {/* Predicción formateada */}
                <div className="mb-3">
                  <label className="text-muted small fw-semibold text-uppercase d-block mb-1" style={{ fontSize: '0.7rem' }}>
                    Clasificación Bruta del Modelo
                  </label>
                  <code className="fs-6 bg-light px-2 py-1 rounded-2 border d-inline-block fw-semibold" style={{ color: obtenerColorDecision(resultado.prediccion) }}>
                    {formatearPrediccion(resultado.prediccion)}
                  </code>
                </div>

                {/* Confianza */}
                <div className="mb-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="text-muted small fw-semibold">🎯 Confianza</span>
                    <span className="fw-bold">{(resultado.confianza * 100).toFixed(1)}%</span>
                  </div>
                  <div className="confianza-barra">
                    <div
                      className="confianza-barra-inner"
                      style={{
                        width: `${(resultado.confianza * 100).toFixed(1)}%`,
                        backgroundColor: resultado.confianza > 0.7 ? '#22C55E' : resultado.confianza > 0.4 ? '#F59E0B' : '#EF4444'
                      }}
                    />
                  </div>
                </div>

                {/* Decisión */}
                <div className="p-3 rounded-3 mb-3" style={{ background: resultado.prediccion.includes('ALTA') ? 'rgba(239, 68, 68, 0.08)' : 'rgba(16, 185, 129, 0.08)', borderLeft: `4px solid ${resultado.prediccion.includes('ALTA') ? '#EF4444' : '#10B981'}` }}>
                  <span className="text-uppercase fw-bold d-block mb-1" style={{ fontSize: '0.75rem', color: resultado.prediccion.includes('ALTA') ? '#DC2626' : '#059669' }}>
                    🎯 Decisión Estratégica Recomendada
                  </span>
                  <h4 className="fw-bold mb-0" style={{ color: resultado.prediccion.includes('ALTA') ? '#B91C1C' : '#047857' }}>
                    {obtenerDecision(resultado.prediccion)}
                  </h4>
                </div>

                {/* Recomendaciones */}
                <h6 className="fw-bold text-dark mb-2" style={{ fontSize: '0.85rem' }}>
                  <i className="bi bi-check2-circle text-primary me-2"></i>Acciones de Optimización
                </h6>
                <div className="d-flex flex-column gap-1">
                  {resultado.recomendaciones.map((rec: string, index: number) => (
                    <div key={index} className="bg-white p-2 rounded-2 border shadow-sm d-flex align-items-start" style={{ fontSize: '0.85rem' }}>
                      <i className="bi bi-arrow-right-short text-primary me-1"></i>
                      <span className="text-secondary fw-medium">{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="saas-card p-4 h-100 d-flex flex-column align-items-center justify-content-center text-center bg-light bg-opacity-50 border-dashed">
                <div className="bg-secondary bg-opacity-10 text-secondary p-3 rounded-circle mb-2 fs-3">
                  <i className="bi bi-cpu"></i>
                </div>
                <h6 className="fw-bold text-dark mb-1">Esperando Ejecución</h6>
                <p className="text-muted mb-0" style={{ fontSize: '0.85rem', maxWidth: '280px' }}>
                  Haz clic en el botón <strong>"Ejecutar Predicción IA"</strong> para procesar las variables.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Tabla de Inventario - Con botón Agregar Producto */}
        <div className="saas-card p-3">
          <div className="mb-3 border-bottom pb-2 d-flex justify-content-between align-items-center">
            <div>
              <h5 className="fw-bold text-dark mb-1">
                <i className="bi bi-table text-primary me-2"></i>Inventario en Tiempo Real
              </h5>
              <p className="text-muted mb-0" style={{ fontSize: '0.8rem' }}>
                Base de datos administrada en MySQL y consumida vía Spring Boot
              </p>
            </div>
            <button
              className="btn-agregar"
              onClick={() => setMostrarModal(true)}
            >
              <i className="bi bi-plus-circle"></i> Agregar Producto
            </button>
          </div>

          <div className="table-responsive">
            <table className="table-custom">
              <thead>
                <tr>
                  <th><i className="bi bi-hash me-1"></i> ID</th>
                  <th><i className="bi bi-box me-1"></i> Producto</th>
                  <th><i className="bi bi-tag me-1"></i> Precio Unitario</th>
                  <th><i className="bi bi-layers me-1"></i> Stock Actual</th>
                  <th><i className="bi bi-arrow-right me-1"></i> Acción</th>
                </tr>
              </thead>
              <tbody>
                {productos.length > 0 ? (
                  productos.map((p: any) => (
                    <tr
                      key={p.id}
                      className={productoSeleccionado?.id === p.id ? 'seleccionado' : ''}
                      onClick={() => seleccionarProducto(p)}
                    >
                      <td className="fw-semibold text-muted">#{p.id}</td>
                      <td className="fw-bold text-dark">{p.nombre}</td>
                      <td className="fw-semibold text-primary">S/{p.precio}</td>
                      <td>
                        <span className={`badge ${(p.stockActual || p.stock_actual || 0) < 50 ? 'bg-danger bg-opacity-10 text-danger' : 'bg-success bg-opacity-10 text-success'} px-2 py-1 rounded-pill`} style={{ fontSize: '0.75rem' }}>
                          {p.stockActual || p.stock_actual || 0} uds
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={(e) => {
                            e.stopPropagation();
                            console.log('Editando producto:', p);
                            seleccionarProducto(p);
                          }}
                        >
                          <i className="bi bi-pencil"></i> Editar
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center py-4">
                      <div className="text-muted my-2">
                        <i className="bi bi-inbox fs-3 d-block mb-1"></i>
                        No se encontraron registros en MySQL.
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal para agregar producto */}
      {mostrarModal && (
        <AgregarProductoModal
          onClose={() => setMostrarModal(false)}
          onProductoAgregado={() => {
            cargarProductos();
            setMostrarModal(false);
          }}
        />
      )}
    </>
  );
}

export default App;