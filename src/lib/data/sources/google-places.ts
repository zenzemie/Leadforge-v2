/**
 * Google Places API Integration
 * Primary Purpose: Local business discovery and reputation assessment
 */

export interface GooglePlacesConfig {
  apiKey: string
  baseUrl?: string
}

export interface GooglePlacesSearchResult {
  placeId: string
  name: string
  address: string
  location: {
    latitude: number
    longitude: number
  }
  website?: string
  phoneNumber?: string
  rating?: number
  reviewCount?: number
  businessStatus?: 'OPERATIONAL' | 'CLOSED_PERMANENTLY' | 'CLOSED_TEMPORARILY'
}

export interface GooglePlaceDetails extends GooglePlacesSearchResult {
  openingHours?: string[]
  photos?: string[]
  reviews?: Array<{
    rating: number
    text: string
    time: string
  }>
}

export class GooglePlacesClient {
  private apiKey: string
  private baseUrl = 'https://places.googleapis.com/v1'

  constructor(config: GooglePlacesConfig) {
    this.apiKey = config.apiKey
  }

  /**
   * Search for businesses by text query and location
   */
  async searchText(query: string, location: { latitude: number; longitude: number }, radiusMeters = 5000): Promise<GooglePlacesSearchResult[]> {
    const response = await fetch(`${this.baseUrl}/places:searchText`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': this.apiKey,
      },
      body: JSON.stringify({
        textQuery: query,
        locationBias: {
          circle: {
            center: location,
            radius: radiusMeters,
          },
        },
        maxResultCount: 20,
      }),
    })

    if (!response.ok) {
      throw new Error(`Google Places search failed: ${response.statusText}`)
    }

    const data = await response.json()
    
    return (data.places || []).map((place: any) => ({
      placeId: place.id,
      name: place.displayName?.text || place.name,
      address: place.formattedAddress || place.address,
      location: place.location,
      website: place.websiteUri,
      phoneNumber: place.phoneNumber,
      rating: place.rating,
      reviewCount: place.userRatingCount,
      businessStatus: place.businessStatus,
    }))
  }

  /**
   * Get detailed information about a specific place
   */
  async getPlaceDetails(placeId: string): Promise<GooglePlaceDetails | null> {
    const response = await fetch(`${this.baseUrl}/places/${placeId}?fields=id,displayName,formattedAddress,location,website,phoneNumber,rating,userRatingCount,businessStatus,regularOpeningHours,photos,reviews`, {
      method: 'GET',
      headers: {
        'X-Goog-Api-Key': this.apiKey,
      },
    })

    if (!response.ok) {
      console.error(`Failed to get place details: ${response.statusText}`)
      return null
    }

    const place = await response.json()
    
    return {
      placeId: place.id,
      name: place.displayName?.text || place.name,
      address: place.formattedAddress,
      location: place.location,
      website: place.websiteUri,
      phoneNumber: place.phoneNumber,
      rating: place.rating,
      reviewCount: place.userRatingCount,
      businessStatus: place.businessStatus,
      openingHours: place.regularOpeningHours?.weekdayDescriptions,
      photos: place.photos?.map((p: any) => p.name),
      reviews: place.reviews?.map((r: any) => ({
        rating: r.rating,
        text: r.text,
        time: r.publishTime,
      })),
    }
  }

  /**
   * Search businesses by category (restaurant, hotel, retail, etc.)
   */
  async searchByCategory(category: string, city: string, state: string): Promise<GooglePlacesSearchResult[]> {
    const query = `${category} in ${city}, ${state}`
    // Use a center point approximation - in production, you'd geocode the city first
    const location = { latitude: 40.7128, longitude: -74.0060 } // Default to NYC, should be dynamic
    
    return this.searchText(query, location, 25000)
  }
}

/**
 * Extract domain from Google Places website URL
 */
export function extractDomainFromGooglePlaces(websiteUrl?: string): string | null {
  if (!websiteUrl) return null
  
  try {
    const url = new URL(websiteUrl)
    return url.hostname.replace(/^www\./, '')
  } catch {
    return null
  }
}