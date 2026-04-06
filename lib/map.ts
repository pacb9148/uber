/**
 * Map utilities — Thin re-export from services/map-service.
 *
 * This file exists for backward compatibility. New code should import
 * directly from `@/services/map-service`.
 */
export {
  generateMarkersFromData,
  calculateRegion,
  calculateDriverTimes,
} from "@/services/map-service";
