import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  url = 'http://localhost:4000/api/productos/';

  constructor(private http: HttpClient) { }

  getProductos(): Observable<any> {
    //El get con http devulve un observable tomar en cuenta eso
    return this.http.get(this.url);
  }


  //METODO ELIMIMINAR
  eliminarProducto(id: string): Observable<any> {
    return this.http.delete(this.url + id);
  }

  //METODO CREAR PRODUCTO
  guardarProducto(producto: Producto): Observable<any> {
    return this.http.post(this.url, producto);
  }

  //METODO ACTUALIZAR
  //El primero es para manejar cada producto con un solo id que hicimos en servicio es buscar
  obtenerProducto(id: string): Observable<any> {
    return this.http.get(this.url + id);
  }
  //Con la busqueda recien encontramos el producto para poderlo editar
  editarProducto(id: string, producto: Producto): Observable<any> {
    return this.http.put(this.url + id, producto);
  }



}
