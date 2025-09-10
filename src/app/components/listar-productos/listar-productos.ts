import { CommonModule } from '@angular/common';
import { Component, OnInit} from '@angular/core';
import { RouterLink } from '@angular/router';
// Añade ChangeDetectorRef esto para el error de actualizacion
import { ChangeDetectorRef } from '@angular/core';

import { ProductoService } from '../../services/producto.service';
import { CurrencyPipe } from '@angular/common';
import { Producto } from '../../models/producto';
import { ToastrService } from 'ngx-toastr';
import { error } from 'console';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-listar-productos',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    CurrencyPipe,
  ],
  templateUrl: './listar-productos.html',
  styleUrl: './listar-productos.css'
})
export class ListarProductos implements OnInit{
  listProductos: Producto[] = [];

  //Con este constructor inyectamos lo siguiente:
  constructor(private _productoService: ProductoService,
    private toastr: ToastrService,
    private cdRef: ChangeDetectorRef
  ){

  }

  ngOnInit(): void {
      this.obtenerProductos();
  }

  obtenerProductos() {
    //Al ser Observable que es el get se debe suscribir
    this._productoService.getProductos().subscribe(data => {
      console.log(data);
      this.listProductos = data;
      //error de expresión cambiada
      this.cdRef.detectChanges();
    }, error => {
      console.log(error);
    })
  }
  
  //ELIMINAR PRODUCTO
  eliminarProducto(id: any) {
    this._productoService.eliminarProducto(id).subscribe(data => {
      this.toastr.error('El Producto fue eliminado Exitosamente', 'Producto Eliminado');
      this.obtenerProductos();
    }, error => {
      console.log(error);
    })
  }

  //CREAR PRODUCTO
  
}
