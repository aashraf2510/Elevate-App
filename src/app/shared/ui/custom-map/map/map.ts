import { Component, inject, PLATFORM_ID } from '@angular/core';
import { GoogleMapsModule } from '@angular/google-maps';
import GoogleMapsMarker from '../map-marker.model';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-map',
  imports: [GoogleMapsModule],
  templateUrl: './map.html',
  styleUrl: './map.css',
})
export class Map {
  // Setup the map
  center!: google.maps.LatLng;
  mapOptions!: google.maps.MapOptions;
  marker!: GoogleMapsMarker;
  private timeoutId!: ReturnType<typeof setTimeout>;
  // inject services
  private readonly _platform = inject(PLATFORM_ID);

  private readonly _defaultLat = 31.214639; // Default Lat
  private readonly _defaultLng = 29.945708; // Default Lng

  get markerOptions() {
    if (!this.marker) {
      this.setMarker(this._defaultLat, this._defaultLng);
    }
    return this.marker;
  }

  setUpMap() {
    const location = this.getUserLocation();
    this.center = new google.maps.LatLng(location.lat, location.lng);
    this.setMarker(location.lat, location.lng);
    this.setMapOptions(this.center);
  }

  setMarker(lat: number, lng: number, applyAnimation: boolean = false) {
    this.marker = {
      position: { lat, lng },
    };

    if (applyAnimation) {
      this.marker.options = {
        animation: google.maps.Animation,
      };
    }
  }

  setMapOptions(center: google.maps.LatLng, zoom: number = 15) {
    this.mapOptions = {
      center: center,
      zoom: zoom,
    };
  }

  getUserLocation(): { lat: number; lng: number } {
    let lat = this._defaultLat;
    let lng = this._defaultLng;

    if (isPlatformBrowser(this._platform)) {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
          lat = position.coords.latitude;
          lng = position.coords.longitude;
        });
      }
    }

    return { lat, lng };
  }

  mapClick(event: google.maps.MapMouseEvent) {
    if (event.latLng) {
      const lat = event.latLng.lat();
      const lng = event.latLng.lng();
      this.marker.position = { lat, lng };
      console.log(`Map clicked at latitude: ${lat}, longitude: ${lng}`);
    }
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this._platform)) {
      if (window.google) {
        this.timeoutId = setTimeout(() => {
          this.setUpMap();
        }, 100);
      } else {
        console.log('Google API not loaded yet');
      }
    }
  }
}
