import { Client } from '@googlemaps/google-maps-services-js';

const client = new Client({});

export interface GeocodingResult {
  lat: number;
  lng: number;
  formattedAddress: string;
  placeId: string;
}

export interface DirectionsResult {
  distance: string;
  duration: string;
  steps: Array<{
    instruction: string;
    distance: string;
    duration: string;
  }>;
  polyline: string;
}

class MapsService {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.GOOGLE_MAPS_API_KEY || '';
    if (!this.apiKey) {
      console.warn('GOOGLE_MAPS_API_KEY no esta configurada');
    }
  }

  // Geocodificacion: Direccion → Coordenadas
  async geocodeAddress(address: string): Promise<GeocodingResult | null> {
    try {
      const response = await client.geocode({
        params: {
          address,
          key: this.apiKey,
        },
        timeout: 5000,
      });

      if (response.data.results.length === 0) {
        return null;
      }

      const result = response.data.results[0];
      return {
        lat: result.geometry.location.lat,
        lng: result.geometry.location.lng,
        formattedAddress: result.formatted_address,
        placeId: result.place_id,
      };
    } catch (error) {
      console.error('Error en geocodificacion:', error);
      return null;
    }
  }

  // Geocodificacion inversa: Coordenadas → Direccion
  async reverseGeocode(lat: number, lng: number): Promise<string | null> {
    try {
      const response = await client.reverseGeocode({
        params: {
          latlng: { lat, lng },
          key: this.apiKey,
        },
        timeout: 5000,
      });

      if (response.data.results.length === 0) {
        return null;
      }

      return response.data.results[0].formatted_address;
    } catch (error) {
      console.error('Error en geocodificacion inversa:', error);
      return null;
    }
  }

  // Obtener direcciones/ruta entre dos puntos
  async getDirections(
    origin: { lat: number; lng: number },
    destination: { lat: number; lng: number }
  ): Promise<DirectionsResult | null> {
    try {
      const response = await client.directions({
        params: {
          origin: `${origin.lat},${origin.lng}`,
          destination: `${destination.lat},${destination.lng}`,
          mode: 'driving',
          key: this.apiKey,
        },
        timeout: 5000,
      });

      if (response.data.routes.length === 0) {
        return null;
      }

      const route = response.data.routes[0];
      const leg = route.legs[0];

      return {
        distance: leg.distance.text,
        duration: leg.duration.text,
        steps: leg.steps.map((step) => ({
          instruction: step.html_instructions.replace(/<[^>]*>/g, ''),
          distance: step.distance.text,
          duration: step.duration.text,
        })),
        polyline: route.overview_polyline.points,
      };
    } catch (error) {
      console.error('Error obteniendo direcciones:', error);
      return null;
    }
  }

  // Validar si una direccion existe y es valida
  async validateAddress(address: string): Promise<boolean> {
    const result = await this.geocodeAddress(address);
    return result !== null;
  }
}

export const mapsService = new MapsService();
export default mapsService;