import { useState } from 'react';
import { agregarProducto } from '../services/api';

interface AgregarProductoModalProps {
    onClose: () => void;
    onProductoAgregado: () => void;
}

const AgregarProductoModal: React.FC<AgregarProductoModalProps> = ({ onClose, onProductoAgregado }) => {
    // ✅ Cambiado: usar snake_case para coincidir con la BD
    const [formData, setFormData] = useState({
        nombre: '',
        precio: 100,
        stock_actual: 50,       
        ventas_7d: 30,           
        descuento_pct: 0,        
        temporada: 0,
        dias_sin_reabastecer: 10,
        rating_producto: 4.0,    
        sku: ''
    });
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === 'nombre' || name === 'sku' ? value : parseFloat(value) || 0
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setCargando(true);
        setError('');

        // 🔍 Verificar qué se está enviando
        console.log('📤 Enviando a Spring Boot:', formData);

        try {
            const response = await agregarProducto(formData);
            console.log('✅ Respuesta:', response);
            onProductoAgregado();
            onClose();
        } catch (err: any) {
            console.error('❌ Error:', err);
            console.error('❌ Respuesta del servidor:', err.response?.data);
            setError('Error al agregar producto. Verifica los datos.');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <div style={styles.header}>
                    <h4 style={styles.titulo}>📦 Agregar Producto</h4>
                    <button onClick={onClose} style={styles.btnCerrar}>✕</button>
                </div>

                {error && <div style={styles.error}>{error}</div>}

                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.grid}>
                        <div style={styles.campo}>
                            <label style={styles.label}>Nombre *</label>
                            <input
                                type="text"
                                name="nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                required
                                style={styles.input}
                                placeholder="Ej: Zapatillas Deportivas"
                            />
                        </div>

                        <div style={styles.campo}>
                            <label style={styles.label}>SKU</label>
                            <input
                                type="text"
                                name="sku"
                                value={formData.sku}
                                onChange={handleChange}
                                style={styles.input}
                                placeholder="Ej: PROD-007"
                            />
                        </div>

                        <div style={styles.campo}>
                            <label style={styles.label}>💰 Precio</label>
                            <input
                                type="number"
                                name="precio"
                                value={formData.precio}
                                onChange={handleChange}
                                min="1"
                                max="5000"
                                step="0.1"
                                style={styles.input}
                            />
                        </div>

                        <div style={styles.campo}>
                            <label style={styles.label}>📦 Stock Actual</label>
                            <input
                                type="number"
                                name="stock_actual"        
                                value={formData.stock_actual}
                                onChange={handleChange}
                                min="0"
                                max="10000"
                                style={styles.input}
                            />
                        </div>

                        <div style={styles.campo}>
                            <label style={styles.label}>📊 Ventas 7 días</label>
                            <input
                                type="number"
                                name="ventas_7d"          
                                value={formData.ventas_7d}
                                onChange={handleChange}
                                min="0"
                                max="5000"
                                style={styles.input}
                            />
                        </div>

                        <div style={styles.campo}>
                            <label style={styles.label}>🏷️ Descuento %</label>
                            <input
                                type="number"
                                name="descuento_pct"      
                                value={formData.descuento_pct}
                                onChange={handleChange}
                                min="0"
                                max="90"
                                step="0.1"
                                style={styles.input}
                            />
                        </div>

                        <div style={styles.campo}>
                            <label style={styles.label}>📅 Temporada</label>
                            <select
                                name="temporada"
                                value={formData.temporada}
                                onChange={handleChange}
                                style={styles.input}
                            >
                                <option value="0">Normal</option>
                                <option value="1">Campaña</option>
                                <option value="2">Feriado/Alta Demanda</option>
                            </select>
                        </div>

                        <div style={styles.campo}>
                            <label style={styles.label}>⏳ Días sin reabastecer</label>
                            <input
                                type="number"
                                name="dias_sin_reabastecer" 
                                value={formData.dias_sin_reabastecer}
                                onChange={handleChange}
                                min="0"
                                max="120"
                                style={styles.input}
                            />
                        </div>

                        <div style={styles.campo}>
                            <label style={styles.label}>⭐ Rating (1-5)</label>
                            <input
                                type="number"
                                name="rating_producto"   
                                value={formData.rating_producto}
                                onChange={handleChange}
                                min="1"
                                max="5"
                                step="0.1"
                                style={styles.input}
                            />
                        </div>
                    </div>

                    <div style={styles.botones}>
                        <button type="button" onClick={onClose} style={styles.btnCancelar}>
                            Cancelar
                        </button>
                        <button type="submit" disabled={cargando} style={styles.btnGuardar}>
                            {cargando ? 'Guardando...' : '✅ Guardar Producto'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// ============================================
// ESTILOS 
// ============================================
const styles: { [key: string]: React.CSSProperties } = {
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    modal: {
        background: '#fff',
        borderRadius: '16px',
        padding: '30px',
        maxWidth: '600px',
        width: '90%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        borderBottom: '1px solid #e5e7eb',
        paddingBottom: '12px',
    },
    titulo: {
        fontSize: '20px',
        fontWeight: '700',
        color: '#1a1a2e',
        margin: 0,
    },
    btnCerrar: {
        background: 'none',
        border: 'none',
        fontSize: '24px',
        cursor: 'pointer',
        color: '#6b7280',
    },
    error: {
        padding: '10px 14px',
        background: '#fef2f2',
        border: '1px solid #fca5a5',
        borderRadius: '8px',
        color: '#dc2626',
        marginBottom: '16px',
        fontSize: '14px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '12px',
    },
    campo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    label: {
        fontSize: '13px',
        fontWeight: '600',
        color: '#374151',
    },
    input: {
        padding: '8px 12px',
        border: '2px solid #e5e7eb',
        borderRadius: '8px',
        fontSize: '14px',
        backgroundColor: '#fff',
        color: '#1a1a2e',
        width: '100%',
    },
    botones: {
        display: 'flex',
        gap: '10px',
        justifyContent: 'flex-end',
        marginTop: '8px',
        borderTop: '1px solid #e5e7eb',
        paddingTop: '16px',
    },
    btnCancelar: {
        padding: '10px 20px',
        background: '#f3f4f6',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        color: '#4b5563',
    },
    btnGuardar: {
        padding: '10px 24px',
        background: '#2563EB',
        border: 'none',
        borderRadius: '8px',
        color: '#fff',
        fontSize: '14px',
        fontWeight: '600',
        cursor: 'pointer',
    },
};

export default AgregarProductoModal;