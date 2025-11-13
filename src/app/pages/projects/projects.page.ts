import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonItem,
  IonLabel,
  IonList, IonListHeader,
  IonButtons,
  IonContent,
  IonHeader,
  IonMenu,
  IonMenuButton,
  IonTitle,
  IonToolbar,
  IonButton,
  IonImg,
  IonThumbnail,
  IonAvatar,
  IonIcon,
  IonChip,
} from '@ionic/angular/standalone';

// importados desde la carpeta interfaces
import { Pagina } from '../../interfaces/pagina.interface';
import { Home } from '../../interfaces/home.interface';
import { PAGINAS } from '../../data/paginas.data';
import { FEED_DATA } from '../../data/feed.data';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.page.html',
  styleUrls: ['./projects.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    IonImg,
    IonItem,
    IonLabel,
    IonList,
    IonListHeader,
    IonButtons,
    IonMenu,
    IonMenuButton,
    IonButton,
    IonThumbnail,
    IonAvatar,
    IonIcon,
    IonChip
  ]
})
export class ProjectsPage implements OnInit {

  tituloActual = 'Proyectos';

// arrays importados desde la carpeta data
  paginas: Pagina[] = PAGINAS;
  feed: Home[] = FEED_DATA;

  constructor(private router: Router) { }

  ngOnInit() {
  }

  // paginas que req login, lo uso para que se dejen de ver los login, recover y register
  get paginasConLogin() {
    return this.paginas.filter(p => p.requiereLogin);
  }
  
  // obtener descripcion por titulo
  getDescripcionPorTitulo(titulo: string): string {
    const pagina = this.paginas.find(p => p.titulo === titulo);
    return pagina ? pagina.descripcion : '';
  }

  navegarA(ruta: string) {
    this.router.navigate([ruta]);
  }

    // filtrar solo proyectos
  get projects() {
    return this.feed.filter(item => item.tipo === 'proyecto');
  }
}