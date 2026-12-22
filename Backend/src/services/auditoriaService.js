export async function registrarAuditoria(
  client,
  {
    entidad,
    entidadId,
    accion,
    usuarioId = null,
    rolUsuario = null,
    estadoAnterior = null,
    estadoNuevo = null,
    motivo = null,
    ipOrigen = null
  }
) {
  await client.query(
    `INSERT INTO auditoria_eventos (
       entidad, entidad_id, accion, usuario_id, rol_usuario,
       estado_anterior, estado_nuevo, motivo, ip_origen
     )
     VALUES ($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb, $8, $9)`,
    [
      entidad,
      String(entidadId),
      accion,
      usuarioId,
      rolUsuario,
      estadoAnterior ? JSON.stringify(estadoAnterior) : null,
      estadoNuevo ? JSON.stringify(estadoNuevo) : null,
      motivo,
      ipOrigen
    ]
  );
}
