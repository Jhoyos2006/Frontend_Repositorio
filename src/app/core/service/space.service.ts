import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface SpaceDto {
  id?: number;
  codigo: string;
  nombre: string;
  descripcion?: string;
  capacidad: number;
  tipo: string; // Por ejemplo: 'SALA_REUNIONES', 'OFICINA_PRIVADA', 'SALA_CONFERENCIAS', etc.
  estado: 'DISPONIBLE' | 'OCUPADO' | 'MANTENIMIENTO';
  precioPorHora: number;
  imagenUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SpaceService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/v1/espacios';

  /**
   * Crea un nuevo espacio
   * @param spaceData Datos del espacio a crear
   * @returns Observable con el espacio creado
   */
  createSpace(spaceData: Omit<SpaceDto, 'id' | 'createdAt' | 'updatedAt'>): Observable<SpaceDto> {
    return this.http.post<SpaceDto>(this.baseUrl, spaceData);
  }

  /**
   * Obtiene todos los espacios
   * @returns Observable con la lista de espacios
   */
  getAllSpaces(): Observable<SpaceDto[]> {
    return this.http.get<SpaceDto[]>(this.baseUrl);
  }

  /**
   * Obtiene un espacio por su ID
   * @param id ID del espacio
   * @returns Observable con los datos del espacio
   */
  getSpaceById(id: number): Observable<SpaceDto> {
    return this.http.get<SpaceDto>(`${this.baseUrl}/${id}`);
  }

  /**
   * Actualiza un espacio existente
   * @param id ID del espacio a actualizar
   * @param spaceData Nuevos datos del espacio
   * @returns Observable con el espacio actualizado
   */
  updateSpace(id: number, spaceData: Partial<SpaceDto>): Observable<SpaceDto> {
    return this.http.put<SpaceDto>(`${this.baseUrl}/${id}`, spaceData);
  }

  /**
   * Elimina un espacio (soft delete)
   * @param id ID del espacio a eliminar
   * @returns Observable vacío
   */
  deleteSpace(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  /**
   * Filtra espacios por tipo
   * @param type Tipo de espacio a filtrar
   * @returns Observable con la lista de espacios filtrados
   */
  getSpacesByType(type: string): Observable<SpaceDto[]> {
    return this.http.get<SpaceDto[]>(`${this.baseUrl}/tipo/${type}`);
  }

  /**
   * Filtra espacios por estado
   * @param status Estado para filtrar
   * @returns Observable con la lista de espacios filtrados
   */
  getSpacesByStatus(status: 'DISPONIBLE' | 'OCUPADO' | 'MANTENIMIENTO'): Observable<SpaceDto[]> {
    return this.http.get<SpaceDto[]>(`${this.baseUrl}/estado/${status}`);
  }

  /**
   * Busca espacios por nombre o descripción
   * @param query Término de búsqueda
   * @returns Observable con la lista de espacios que coinciden con la búsqueda
   */
  searchSpaces(query: string): Observable<SpaceDto[]> {
    return this.http.get<SpaceDto[]>(`${this.baseUrl}/buscar`, {
      params: { q: query }
    });
  }
}