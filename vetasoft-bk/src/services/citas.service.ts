/**
 * Citas Service - Migrado de Next.js a Express
 */

import { sql } from "../lib/db.js";

export class CitasService {
  /**
   * Obtener todas las citas con filtros
   */
  static async findAll(filters: {
    veterinario_id?: string | null;
    estado_id?: string | null;
    fecha_inicio?: string | null;
    fecha_fin?: string | null;
  }) {
    const citas = await sql`
      SELECT 
        c.*,
        a.nombre as animal_nombre,
        r.nombre_raza,
        e.nombre_especie,
        cl.nombre as cliente_nombre,
        cl.telefono as cliente_telefono,
        u.nombre as veterinario_nombre,
        v.especialidad,
        tc.nombre as tipo_consulta_nombre,
        ec.estado_nombre
      FROM citas c
      LEFT JOIN animales a ON c.animal_id = a.animal_id AND a.activo = true
      LEFT JOIN razas r ON a.raza_id = r.raza_id AND r.activo = true
      LEFT JOIN especies e ON r.especie_id = e.especie_id AND e.activo = true
      LEFT JOIN clientes cl ON a.cliente_id = cl.cliente_id AND cl.activo = true
      LEFT JOIN veterinarios v ON c.veterinario_id = v.veterinario_id AND v.activo = true
      LEFT JOIN usuarios u ON v.usuario_id = u.usuario_id AND u.activo = true
      LEFT JOIN tipo_consulta tc ON c.tipo_consulta_id = tc.tipo_consulta_id AND tc.activo = true
      LEFT JOIN estado_citas ec ON c.estado_id = ec.estado_id AND ec.activo = true
      WHERE (${filters.veterinario_id}::int IS NULL OR c.veterinario_id = ${filters.veterinario_id}::int)
        AND (${filters.estado_id}::int IS NULL OR c.estado_id = ${filters.estado_id}::int)
        AND (${filters.fecha_inicio}::date IS NULL OR c.fecha_cita >= ${filters.fecha_inicio}::date)
        AND (${filters.fecha_fin}::date IS NULL OR c.fecha_cita <= ${filters.fecha_fin}::date)
      ORDER BY c.fecha_cita DESC
    `;

    // Debug: ver qué datos se están devolviendo
    console.log("🔍 Citas encontradas:", citas.length);
    if (citas.length > 0) {
      console.log("📋 Primera cita:", {
        cita_id: citas[0].cita_id,
        animal_nombre: citas[0].animal_nombre,
        veterinario_nombre: citas[0].veterinario_nombre,
        tipo_consulta_nombre: citas[0].tipo_consulta_nombre,
        estado_nombre: citas[0].estado_nombre,
        todos_los_campos: Object.keys(citas[0]),
      });
    }

    return citas;
  }

  /**
   * Obtener cita por ID
   */
  static async findById(id: number) {
    const cita = await sql`
      SELECT 
        c.*,
        a.nombre as animal_nombre,
        a.edad as animal_edad,
        a.peso as animal_peso,
        cl.nombre as cliente_nombre,
        cl.telefono as cliente_telefono,
        cl.correo as cliente_correo,
        u.nombre as veterinario_nombre,
        tc.nombre as tipo_consulta_nombre,
        tc.costo as tipo_consulta_costo,
        ec.estado_nombre,
        r.nombre_raza,
        e.nombre_especie
      FROM citas c
      LEFT JOIN animales a ON c.animal_id = a.animal_id
      LEFT JOIN clientes cl ON a.cliente_id = cl.cliente_id
      LEFT JOIN razas r ON a.raza_id = r.raza_id
      LEFT JOIN especies e ON r.especie_id = e.especie_id
      LEFT JOIN veterinarios v ON c.veterinario_id = v.veterinario_id
      LEFT JOIN usuarios u ON v.usuario_id = u.usuario_id
      LEFT JOIN tipo_consulta tc ON c.tipo_consulta_id = tc.tipo_consulta_id
      LEFT JOIN estado_citas ec ON c.estado_id = ec.estado_id
      WHERE c.cita_id = ${id}
    `;
    return cita.length > 0 ? cita[0] : null;
  }

  /**
   * Crear cita
   */
  static async create(data: any) {
    // Debug: ver qué datos llegan
    console.log("📝 Datos recibidos para crear cita:", data);

    // Validar que existan los IDs requeridos
    if (
      !data.animal_id ||
      !data.veterinario_id ||
      !data.tipo_consulta_id ||
      !data.estado_id
    ) {
      throw new Error(
        "Faltan campos requeridos: animal_id, veterinario_id, tipo_consulta_id, estado_id"
      );
    }

    // Verificar que el veterinario exista y esté activo
    const veterinarioCheck = await sql`
      SELECT veterinario_id, activo FROM veterinarios 
      WHERE veterinario_id = ${data.veterinario_id}
    `;

    if (veterinarioCheck.length === 0) {
      throw new Error(
        `Veterinario con ID ${data.veterinario_id} no encontrado`
      );
    }

    if (!veterinarioCheck[0].activo) {
      throw new Error(
        `Veterinario con ID ${data.veterinario_id} está inactivo`
      );
    }

    // Verificar que el animal exista y esté activo
    const animalCheck = await sql`
      SELECT animal_id, activo FROM animales 
      WHERE animal_id = ${data.animal_id}
    `;

    if (animalCheck.length === 0) {
      throw new Error(`Animal con ID ${data.animal_id} no encontrado`);
    }

    if (!animalCheck[0].activo) {
      throw new Error(`Animal con ID ${data.animal_id} está inactivo`);
    }

    try {
      const result = await sql`
        INSERT INTO citas (
          animal_id, veterinario_id, tipo_consulta_id, fecha_cita,
          motivo, estado_id, observaciones, fecha_creacion, creado_por
        ) VALUES (
          ${data.animal_id}, 
          ${data.veterinario_id}, 
          ${data.tipo_consulta_id},
          ${data.fecha_cita}, 
          ${data.motivo || null}, 
          ${data.estado_id}, 
          ${data.observaciones || null},
          NOW(),
          ${data.creado_por}
        ) RETURNING *
      `;
      console.log("✅ Cita creada exitosamente:", result[0]);
      return result.length > 0 ? result[0] : null;
    } catch (error: any) {
      console.error("❌ Error al crear cita:", error);
      // Si es un error de foreign key, dar un mensaje más claro
      if (error.code === "23503") {
        if (error.message.includes("veterinario_id")) {
          throw new Error(
            `Veterinario con ID ${data.veterinario_id} no existe en la base de datos`
          );
        } else if (error.message.includes("animal_id")) {
          throw new Error(
            `Animal con ID ${data.animal_id} no existe en la base de datos`
          );
        } else if (error.message.includes("tipo_consulta_id")) {
          throw new Error(
            `Tipo de consulta con ID ${data.tipo_consulta_id} no existe en la base de datos`
          );
        } else if (error.message.includes("estado_id")) {
          throw new Error(
            `Estado con ID ${data.estado_id} no existe en la base de datos`
          );
        }
      }
      throw error;
    }
  }

  /**
   * Actualizar cita
   */
  static async update(id: number, data: any) {
    const updatedCita = await sql`
      UPDATE citas SET
        fecha_cita = COALESCE(${data.fecha_cita}, fecha_cita),
        motivo = COALESCE(${data.motivo}, motivo),
        estado_id = COALESCE(${data.estado_id}, estado_id),
        observaciones = COALESCE(${data.observaciones}, observaciones)
      WHERE cita_id = ${id}
      RETURNING *
    `;
    return updatedCita.length > 0 ? updatedCita[0] : null;
  }

  /**
   * Eliminar cita
   */
  static async delete(id: number) {
    const deletedCita = await sql`
      DELETE FROM citas 
      WHERE cita_id = ${id}
      RETURNING *
    `;
    return deletedCita.length > 0 ? deletedCita[0] : null;
  }
}
