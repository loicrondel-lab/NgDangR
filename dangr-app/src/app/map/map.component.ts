import { Component, ElementRef, OnDestroy, OnInit, ViewChild, AfterViewInit, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { Map } from 'maplibre-gl';

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss'],
})
export class MapComponent  implements OnInit, OnDestroy, AfterViewInit{
  
  @ViewChild('mapContainer', { static: true }) mapContainer!: ElementRef;
  map: any;
  private platformId = inject(PLATFORM_ID);

  constructor() { }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }

  ngOnInit() {}

  ngAfterViewInit() { 
    this.map = new Map({
      container: this.mapContainer.nativeElement,
      style: 'https://api.maptiler.com/maps/streets-v2/style.json?key=mkpGJFWA1hBv6637zlqM',
      center: [2.3522, 48.8566],
      zoom: 16,
      dragRotate: false,
      pitchWithRotate: false,
      trackResize: true
    });

    setTimeout(() => {
      if (this.map) {
        this.map.resize();
      }
    });
  }

}
