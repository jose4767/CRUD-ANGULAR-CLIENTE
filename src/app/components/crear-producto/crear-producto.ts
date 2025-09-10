import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ProductoService } from '../../services/producto.service';
import { error } from 'console';

//Usamos ReactiveForms en este componente en Especifico..Angular +17 es mas Modularizado sino para usar en conjunto configurar Provider de App.ts
@Component({
  selector: 'app-crear-producto',
  //si olvidas standalone: true, el componente no puede resolver dependencias inyectables (como FormBuilder), ya que no está "conectado" al sistema de inyección de Angular.
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,
  ],
  templateUrl: './crear-producto.html',
  styleUrl: './crear-producto.css'
})
export class CrearProducto implements OnInit{
  productoForm: FormGroup;
  titulo = 'Crear producto';
  id: string | null;

  //Ahora vamos a redireccionar al poner aceptar injectando la clase Router con: private router: Router
  constructor(private fb: FormBuilder,
             private router: Router,
            private toastr: ToastrService,
            private _productoService: ProductoService,
            private aRouter: ActivatedRoute        
          ){
    this.productoForm = this.fb.group({
      //Incializamos validaciones para cada cosa del formulario iniciando '' => vacio y tenniendo validacion de segundo parametro
      producto: ['', Validators.required],
      //ver * todo esto.....para:  formControlName="producto"
      categoria: ['', Validators.required],
      ubicacion: ['', Validators.required],
      precio: ['', Validators.required],
    })
    this.id = this.aRouter.snapshot.paramMap.get('id');
  }

  ngOnInit(): void {
      this.esEditar();
  }



  //Aqui el metodo para subir Formulario
  agregarProducto(){
    //Probamos Form y datos subidos en consola desde el navegador con: 
    //console.log(this.productoForm)

    //Aqui vemos un campo especifico el cual podemos revisar dato de entrada
    //console.log(this.productoForm.get('producto')?.value)

    //Aqui usamos la clase Producto de modelos para resguardar los datos de nuestro formulario y asi probarlo con console.log  
    const PRODUCTO: Producto = {
      nombre: this.productoForm.get('producto')?.value,
      categoria: this.productoForm.get('categoria')?.value,
      ubicacion: this.productoForm.get('ubicacion')?.value,
      precio: this.productoForm.get('precio')?.value,
    }

    if (this.id !== null) {
      //Editamos producto

      this._productoService.editarProducto(this.id, PRODUCTO).subscribe(data => {
        this.toastr.info('El producto fue actualizado con exito!', 'Producto Actualizado!');
        this.router.navigate(['/']);
      }, error => {
      console.log(error);
      this.productoForm.reset();
    })

    } else {
      //agregamos producto
      console.log(PRODUCTO);
    this._productoService.guardarProducto(PRODUCTO).subscribe(data => {
      this.toastr.success('El producto fue guardado con exito!', 'Producto Registrado!');
      this.router.navigate(['/']);
    }, error => {
      console.log(error);
      this.productoForm.reset(); //resetear formulario
    })
    }

  }

  esEditar() {
    if (this.id !== null) {
      this.titulo = 'Editar producto';
      this._productoService.obtenerProducto(this.id).subscribe(data => {
        this.productoForm.setValue({
          producto: data.nombre,
          categoria: data.categoria,
          ubicacion: data.ubicacion,
          precio: data.precio,
        })  //Hay otro metodo para estop que es patchvalue
      })
    }
  }


}
