import { useToastStore } from '@/stores/toastStore';
import { sanitizeFilename } from '@/utils/formatters';

/**
 * Composable para la exportación de datos a Excel (CSV con UTF-8 BOM) y generación de PDF/Impresión
 */
export function useExport() {
  const toastStore = useToastStore();

  /**
   * Genera y descarga un archivo CSV compatible con Microsoft Excel en español
   * @param {Object} options 
   * @param {string} options.filename - Nombre base del archivo
   * @param {Array<string>} options.headers - Encabezados de las columnas
   * @param {Array<Array<any>>} options.rows - Filas con los datos
   * @param {string} [options.delimiter=';'] - Delimitador (punto y coma por defecto para Excel en español)
   */
  const exportToCsv = ({ filename, headers, rows, delimiter = ';' }) => {
    try {
      const escapeCell = (cell) => {
        if (cell === null || cell === undefined) return '""';
        let str = String(cell);
        if (/^[=+\-@\t\r]/.test(str)) {
          str = `'${str}`;
        }
        return `"${str.replace(/"/g, '""')}"`;
      };

      const headerRow = headers.map(escapeCell).join(delimiter);
      const dataRows = rows.map(row => row.map(escapeCell).join(delimiter));

      // \uFEFF es el BOM de UTF-8 requerido por Microsoft Excel para abrir con acentos correctamente
      const csvContent = '\uFEFF' + [headerRow, ...dataRows].join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.setAttribute('href', url);

      const cleanName = sanitizeFilename(filename);
      const fechaHoy = new Date().toISOString().split('T')[0];
      link.setAttribute('download', `${cleanName}_${fechaHoy}.csv`);

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      return true;
    } catch (error) {
      console.error('[useExport] Error exportando CSV:', error);
      toastStore.error('Error al Exportar', 'No se pudo generar el archivo de exportación.');
      return false;
    }
  };

  /**
   * Exporta un listado de reportes de una actividad a Excel
   */
  const exportReportesToCsv = (reportes, actividadCodigo) => {
    if (!reportes || reportes.length === 0) {
      toastStore.warning('Sin Datos', 'No hay registros para exportar con los filtros seleccionados.');
      return false;
    }

    const headers = [
      'ID',
      'Fecha',
      'Responsable(s)',
      'Municipio',
      'Parroquia',
      'Comuna',
      'Direccion o Lugar',
      'Descripcion de la Actividad',
      'Total Beneficiarias',
      'Estado Soporte Fisico'
    ];

    const rows = reportes.map(r => {
      const resp = r.responsablePrincipal || (Array.isArray(r.responsables) ? r.responsables.join(', ') : (r.responsable || ''));
      const desc = r.descripcion || (r.detalles ? (r.detalles.observacion || r.detalles.tipoCaso || r.detalles.area || '') : '');
      const comuna = r.comuna && r.comuna !== 'Sin Comuna Asignada' ? r.comuna : 'Sin Comuna';

      return [
        r.id || '',
        r.fecha || '',
        resp,
        r.municipio || '',
        r.parroquia || '',
        comuna,
        r.direccionLugar || '',
        desc,
        r.totalBeneficiarios || 0,
        r.estado || ''
      ];
    });

    const totalBeneficiarias = reportes.reduce((acc, c) => acc + (Number(c.totalBeneficiarios) || 0), 0);
    const success = exportToCsv({
      filename: `IREMUJER_${actividadCodigo || 'Reportes'}`,
      headers,
      rows
    });

    if (success) {
      toastStore.success(
        'Excel Generado con Éxito',
        `Se descargó el archivo con ${reportes.length} registros y ${totalBeneficiarias} beneficiarias.`
      );
    }

    return success;
  };

  /**
   * Exporta la tabla de consolidado institucional a Excel
   */
  const exportConsolidadoToCsv = (filasConsolidadas, corte = '2026') => {
    if (!filasConsolidadas || filasConsolidadas.length === 0) {
      toastStore.warning('Sin Datos', 'No hay información en el consolidado para exportar.');
      return false;
    }

    const headers = [
      'Programa',
      'Codigo Actividad',
      'Nombre de la Actividad',
      'Meta Programada',
      'Ejecutado (Beneficiarias)',
      '% Cumplimiento',
      'Carpetas Entregadas',
      'Carpetas Pendientes'
    ];

    const rows = filasConsolidadas.map(f => [
      f.programa || '',
      f.codigo || '',
      f.nombre || '',
      f.meta || 0,
      f.ejecutado || 0,
      `${f.porcentaje || 0}%`,
      f.entregados || 0,
      f.pendientes || 0
    ]);

    const success = exportToCsv({
      filename: `IREMUJER_Consolidado_${corte}`,
      headers,
      rows
    });

    if (success) {
      toastStore.success(
        'Excel Consolidado Generado',
        'Se descargó el consolidado institucional en formato Excel (.csv).'
      );
    }

    return success;
  };

  /**
   * Dispara la vista preliminar de impresión para exportar a PDF
   */
  const triggerPdfPrint = (titulo = 'Exportación a PDF') => {
    toastStore.info(
      titulo,
      'Abriendo vista preliminar de impresión. Selecciona "Guardar como PDF" en el destino de tu impresora.'
    );
    setTimeout(() => {
      window.print();
    }, 450);
  };

  return {
    exportToCsv,
    exportReportesToCsv,
    exportConsolidadoToCsv,
    triggerPdfPrint
  };
}
