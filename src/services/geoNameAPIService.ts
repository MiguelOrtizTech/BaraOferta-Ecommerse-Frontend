import axios from "axios";
import type { GeoNameAPI } from "../types/geoName.type";

export const fetchGeoData = async (postalCode: string): Promise<GeoNameAPI[]> => {
  const res = await axios.get("http://api.geonames.org/postalCodeLookupJSON", {
    params: {
      postalcode: postalCode,
      country: "MX",
      username: "miguelortiz",
    },
  });

  return res.data.postalcodes as GeoNameAPI[];
};
