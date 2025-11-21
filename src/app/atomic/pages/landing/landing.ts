import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, MatCardModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      
      <!-- Header -->
      <header class="bg-white shadow-sm sticky top-0 z-50">
        <nav class="container mx-auto px-4 py-4 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <mat-icon class="text-white">business</mat-icon>
            </div>
            <span class="text-xl font-bold text-gray-900">CoWorking</span>
          </div>
          
          <div class="hidden md:flex items-center gap-6">
            <a href="#espacios" class="text-gray-600 hover:text-blue-600 transition">Espacios</a>
            <a href="#servicios" class="text-gray-600 hover:text-blue-600 transition">Servicios</a>
            <a href="#precios" class="text-gray-600 hover:text-blue-600 transition">Precios</a>
            <a href="#contacto" class="text-gray-600 hover:text-blue-600 transition">Contacto</a>
          </div>
          
          <div class="flex items-center gap-3">
            <button mat-button routerLink="/login">Iniciar Sesión</button>
            <button mat-raised-button color="primary" routerLink="/register">Registrarse</button>
          </div>
        </nav>
      </header>

      <!-- Hero Section -->
      <section class="container mx-auto px-4 py-20">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 class="text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Tu espacio de trabajo ideal
            </h1>
            <p class="text-xl text-gray-600 mb-8">
              Reserva salas de reuniones, escritorios y espacios colaborativos en minutos. 
              Flexibilidad total para tu equipo.
            </p>
            <div class="flex gap-4">
              <button mat-raised-button color="primary" class="!py-6 !px-8 !text-lg" routerLink="/register">
                Comenzar Gratis
              </button>
              <button mat-stroked-button class="!py-6 !px-8 !text-lg" routerLink="/espacios">
                Ver Espacios
              </button>
            </div>
            
            <!-- Stats -->
            <div class="grid grid-cols-3 gap-6 mt-12">
              <div>
                <p class="text-3xl font-bold text-blue-600">45+</p>
                <p class="text-sm text-gray-600">Espacios</p>
              </div>
              <div>
                <p class="text-3xl font-bold text-blue-600">500+</p>
                <p class="text-sm text-gray-600">Usuarios</p>
              </div>
              <div>
                <p class="text-3xl font-bold text-blue-600">24/7</p>
                <p class="text-sm text-gray-600">Acceso</p>
              </div>
            </div>
          </div>
          
          <div class="relative">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800" 
              alt="Coworking space"
              class="rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      <!-- Features -->
      <section id="servicios" class="bg-white py-20">
        <div class="container mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-gray-900 mb-4">¿Por qué elegirnos?</h2>
            <p class="text-xl text-gray-600">Todo lo que necesitas para trabajar mejor</p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8">
            <mat-card class="text-center p-8 hover:shadow-xl transition">
              <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <mat-icon class="text-blue-600 text-4xl">schedule</mat-icon>
              </div>
              <h3 class="text-xl font-bold mb-3">Reserva Instantánea</h3>
              <p class="text-gray-600">Reserva en segundos y confirma al instante. Sin esperas ni complicaciones.</p>
            </mat-card>
            
            <mat-card class="text-center p-8 hover:shadow-xl transition">
              <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <mat-icon class="text-green-600 text-4xl">attach_money</mat-icon>
              </div>
              <h3 class="text-xl font-bold mb-3">Precios Flexibles</h3>
              <p class="text-gray-600">Paga solo por lo que usas. Planes por hora, día o mes.</p>
            </mat-card>
            
            <mat-card class="text-center p-8 hover:shadow-xl transition">
              <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <mat-icon class="text-purple-600 text-4xl">wifi</mat-icon>
              </div>
              <h3 class="text-xl font-bold mb-3">Todo Incluido</h3>
              <p class="text-gray-600">WiFi de alta velocidad, café ilimitado y equipamiento profesional.</p>
            </mat-card>
          </div>
        </div>
      </section>

      <!-- Spaces Preview -->
      <section id="espacios" class="py-20">
        <div class="container mx-auto px-4">
          <div class="text-center mb-16">
            <h2 class="text-4xl font-bold text-gray-900 mb-4">Nuestros Espacios</h2>
            <p class="text-xl text-gray-600">Encuentra el espacio perfecto para ti</p>
          </div>
          
          <div class="grid md:grid-cols-3 gap-8">
            <mat-card class="overflow-hidden hover:shadow-xl transition">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=400" 
                alt="Sala de reuniones"
                class="w-full h-48 object-cover"
              />
              <div class="p-6">
                <h3 class="text-xl font-bold mb-2">Salas de Reuniones</h3>
                <p class="text-gray-600 mb-4">Espacios profesionales para 4-12 personas</p>
                <div class="flex items-center justify-between">
                  <span class="text-2xl font-bold text-blue-600">$50<span class="text-sm text-gray-500">/hora</span></span>
                  <button mat-raised-button color="primary">Ver más</button>
                </div>
              </div>
            </mat-card>
            
            <mat-card class="overflow-hidden hover:shadow-xl transition">
              <img 
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400" 
                alt="Escritorio"
                class="w-full h-48 object-cover"
              />
              <div class="p-6">
                <h3 class="text-xl font-bold mb-2">Escritorios</h3>
                <p class="text-gray-600 mb-4">Espacios individuales con todo lo necesario</p>
                <div class="flex items-center justify-between">
                  <span class="text-2xl font-bold text-blue-600">$25<span class="text-sm text-gray-500">/hora</span></span>
                  <button mat-raised-button color="primary">Ver más</button>
                </div>
              </div>
            </mat-card>
            
            <mat-card class="overflow-hidden hover:shadow-xl transition">
              <img 
                src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400" 
                alt="Auditorio"
                class="w-full h-48 object-cover"
              />
              <div class="p-6">
                <h3 class="text-xl font-bold mb-2">Auditorio</h3>
                <p class="text-gray-600 mb-4">Para eventos y conferencias hasta 50 personas</p>
                <div class="flex items-center justify-between">
                  <span class="text-2xl font-bold text-blue-600">$150<span class="text-sm text-gray-500">/hora</span></span>
                  <button mat-raised-button color="primary">Ver más</button>
                </div>
              </div>
            </mat-card>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="bg-blue-600 py-20">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-4xl font-bold text-white mb-4">¿Listo para empezar?</h2>
          <p class="text-xl text-blue-100 mb-8">Únete a cientos de profesionales que ya confían en nosotros</p>
          <button mat-raised-button class="!bg-white !text-blue-600 !py-6 !px-12 !text-lg" routerLink="/register">
            Crear Cuenta Gratis
          </button>
        </div>
      </section>

      <!-- Footer -->
      <footer class="bg-gray-900 text-white py-12">
        <div class="container mx-auto px-4">
          <div class="grid md:grid-cols-4 gap-8">
            <div>
              <div class="flex items-center gap-2 mb-4">
                <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <mat-icon class="text-white text-sm">business</mat-icon>
                </div>
                <span class="font-bold">CoWorking</span>
              </div>
              <p class="text-gray-400">Tu espacio de trabajo ideal</p>
            </div>
            
            <div>
              <h4 class="font-bold mb-4">Empresa</h4>
              <ul class="space-y-2 text-gray-400">
                <li><a href="#" class="hover:text-white">Sobre nosotros</a></li>
                <li><a href="#" class="hover:text-white">Blog</a></li>
                <li><a href="#" class="hover:text-white">Carreras</a></li>
              </ul>
            </div>
            
            <div>
              <h4 class="font-bold mb-4">Soporte</h4>
              <ul class="space-y-2 text-gray-400">
                <li><a href="#" class="hover:text-white">Centro de ayuda</a></li>
                <li><a href="#" class="hover:text-white">Contacto</a></li>
                <li><a href="#" class="hover:text-white">FAQs</a></li>
              </ul>
            </div>
            
            <div>
              <h4 class="font-bold mb-4">Legal</h4>
              <ul class="space-y-2 text-gray-400">
                <li><a href="#" class="hover:text-white">Términos</a></li>
                <li><a href="#" class="hover:text-white">Privacidad</a></li>
                <li><a href="#" class="hover:text-white">Cookies</a></li>
              </ul>
            </div>
          </div>
          
          <div class="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CoWorking. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  `
})
export class LandingComponent {}