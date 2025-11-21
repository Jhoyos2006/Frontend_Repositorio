import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ResourceDto {
  id?: number;
  nombre: string;
  descripcion?: string;
  tipo: 'TECNOLOGIA' | 'MUEBLE' | 'OTRO';
  estado: 'DISPONIBLE' | 'EN_USO' | 'MANTENIMIENTO';
  espacioId: number;
  codigoIdentificacion: string;
  fechaAdquisicion?: string;
  marca?: string;
  modelo?: string;
  disponible: boolean;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ResourceService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:8080/api/v1/recursos';

  /**
   * Crea un nuevo recurso
   * @param resourceData Datos del recurso a crear
   * @returns Observable con el recurso creado
   */
  createResource(resourceData: Omit<ResourceDto, 'id' | 'createdAt' | 'updatedAt'>): Observable<ResourceDto> {
    return this.http.post<ResourceDto>(this.baseUrl, resourceData);
  }

  /**
   * Obtiene todos los recursos
   * @returns Observable con la lista de recursos
   */
  getAllResources(): Observable<ResourceDto[]> {
    return this.http.get<ResourceDto[]>(this.baseUrl);
  }

  /**
   * Obtiene recursos por espacio
   * @param spaceId ID del espacio
   * @returns Observable con la lista de recursos del espacio
   */
  getResourcesBySpace(spaceId: number): Observable<ResourceDto[]> {
    return this.http.get<ResourceDto[]>(`${this.baseUrl}/by-space/${spaceId}`);
  }

  /**
   * Obtiene un recurso por su ID
   * @param id ID del recurso
   * @returns Observable con los datos del recurso
   */
  getResourceById(id: number): Observable<ResourceDto> {
    return this.http.get<ResourceDto>(`${this.baseUrl}/${id}`);
  }

  /**
   * Actualiza un recurso existente
   * @param id ID del recurso a actualizar
   * @param resourceData Nuevos datos del recurso
   * @returns Observable con el recurso actualizado
   */
  updateResource(id: number, resourceData: Partial<ResourceDto>): Observable<ResourceDto> {
    return this.http.put<ResourceDto>(`${this.baseUrl}/${id}`, resourceData);
  }

  /**
   * Actualiza la disponibilidad de un recurso
   * @param id ID del recurso
   * @param available Nuevo estado de disponibilidad
   * @returns Observable con el recurso actualizado
   */
  updateResourceAvailability(id: number, available: boolean): Observable<ResourceDto> {
    return this.http.patch<ResourceDto>(`${this.baseUrl}/${id}/availability`, available);
  }

  /**
   * Elimina un recurso (soft delete)
   * @param id ID del recurso a eliminar
   * @returns Observable vacío
   */
  deleteResource(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  /**
   * Filtra recursos por tipo
   * @param type Tipo de recurso
   * @returns Observable con la lista de recursos filtrados
   */
  getResourcesByType(type: 'TECNOLOGIA' | 'MUEBLE' | 'OTRO'): Observable<ResourceDto[]> {
    return this.http.get<ResourceDto[]>(`${this.baseUrl}/tipo/${type}`);
  }

  /**
   * Filtra recursos por estado
   * @param status Estado del recurso
   * @returns Observable con la lista de recursos filtrados
   */
  getResourcesByStatus(status: 'DISPONIBLE' | 'EN_USO' | 'MANTENIMIENTO'): Observable<ResourceDto[]> {
    return this.http.get<ResourceDto[]>(`${this.baseUrl}/estado/${status}`);
  }
}