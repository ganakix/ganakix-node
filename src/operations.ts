// GENERATED from the Ganakix OpenAPI file, openapi.public.v1.json
// (API 0.5.0, spec 800f3d304920136e). Do not edit by hand: it is regenerated when the API changes.

import type { CallOptions, Envelope, QueryValue } from "./core.ts";

/** Every route of the API, one method each. `GanakixClient` supplies `call`. */
export abstract class Operations {
  protected abstract call(
    method: string,
    path: string,
    parts: { path?: Record<string, string>; query?: Record<string, QueryValue>; body?: unknown },
    options?: CallOptions,
  ): Promise<Envelope>;

  /** `POST /ascendant`, scope `charts:read`. */
  ascendant(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/ascendant", { body }, options);
  }

  /** `POST /ashtakavarga`, scope `strength:read`. */
  ashtakavarga(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/ashtakavarga", { body }, options);
  }

  /** `POST /ashtakavarga-prastara`, scope `strength:read`. */
  ashtakavargaPrastara(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/ashtakavarga-prastara", { body }, options);
  }

  /** The year that begins at the Lichun of `lichun_year`, its pillar and the twelve animals' rows; `animal` keeps that animal's row only. `POST /bazi/animal-year`, scope `bazi:read`. */
  baziAnimalYear(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bazi/animal-year", { body }, options);
  }

  /** The pillars, stems and branches, the day master, element counts, relations and luck pillars, read on the birth's local clock in true solar time. `POST /bazi/chart`, scope `bazi:read`. */
  baziChart(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bazi/chart", { body }, options);
  }

  /** The day's pillar, its hours with the noble helper's marked, and tomorrow's day pillar with the chart's pillars it clashes with. `POST /bazi/day`, scope `bazi:read`. */
  baziDay(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bazi/day", { body }, options);
  }

  /** Each side's day master and the relations between the two charts' pillars. `POST /bazi/match`, scope `bazi:read`. */
  baziMatch(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bazi/match", { body }, options);
  }

  /** The month pillars of the Chinese year that holds `at`, each with its relations to the chart. `POST /bazi/months`, scope `bazi:read`. */
  baziMonths(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bazi/months", { body }, options);
  }

  /** The year, month, day and hour pillars of the moment `at` (default the moment of the request), with their relations to the chart. `POST /bazi/now`, scope `bazi:read`. */
  baziNow(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bazi/now", { body }, options);
  }

  /** The 24 terms whose instant falls in the civil `year` on the clock of `timezone`, in time order. `POST /bazi/solar-terms`, scope `bazi:read`. */
  baziSolarTerms(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bazi/solar-terms", { body }, options);
  }

  /** The Chinese year that holds `at` and its pillar's relations to the chart's pillars. `POST /bazi/year`, scope `bazi:read`. */
  baziYear(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bazi/year", { body }, options);
  }

  /** `POST /birth-chart`, scope `charts:read`. */
  birthChart(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/birth-chart", { body }, options);
  }

  /** `POST /dasha`, scope `dasha:read`. */
  dasha(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/dasha", { body }, options);
  }

  /** `POST /divisional-chart`, scope `charts:read`. */
  divisionalChart(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/divisional-chart", { body }, options);
  }

  /** Sect, lots, the annual profection and zodiacal releasing at `at` (each technique on request), on the whole-sign chart. `POST /hellenistic/reading`, scope `hellenistic:read`. */
  hellenisticReading(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/hellenistic/reading", { body }, options);
  }

  /** The birth's and the partner's whole-sign charts, sect and lots, side by side. `POST /hellenistic/relationship`, scope `hellenistic:read`. */
  hellenisticRelationship(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/hellenistic/relationship", { body }, options);
  }

  /** `POST /houses`, scope `charts:read`. */
  houses(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/houses", { body }, options);
  }

  /** The Lal Kitab chart (houses and planets). `POST /lalkitab/chart`, scope `lalkitab:read`. */
  lalkitabChart(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/lalkitab/chart", { body }, options);
  }

  /** A Lal Kitab chart from each of the nine planets placed by house. `POST /lalkitab/chart-by-houses`, scope `lalkitab:read`. */
  lalkitabChartByHouses(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/lalkitab/chart-by-houses", { body }, options);
  }

  /** The Lal Kitab year chart (varshphal) for the year of life running on `at` (35-year cycle; Saturn at year 1). `POST /lalkitab/varshphal`, scope `lalkitab:read`. */
  lalkitabVarshphal(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/lalkitab/varshphal", { body }, options);
  }

  /** Place suggestions as the user types, proxied to the private Location service. `GET /location/autocomplete`, scope `location:read`. */
  locationAutocomplete(params: { q: QueryValue; limit?: QueryValue; country?: QueryValue }, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/location/autocomplete", { query: { q: params.q, limit: params.limit, country: params.country } }, options);
  }

  /** The place an earlier answer's `id` names (`geonames:<digits>`, or the bare digits), proxied to the private Location service. `GET /location/places`, scope `location:read`. */
  locationPlaces(params: { place_id: QueryValue }, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/location/places", { query: { place_id: params.place_id } }, options);
  }

  /** Coordinate to the nearest settlements, proxied to the private Location service; `distanceMeters` is to each settlement's centre, not to a street address. `GET /location/reverse`, scope `location:read`. */
  locationReverse(params: { latitude: QueryValue; longitude: QueryValue; limit?: QueryValue; radius_m?: QueryValue }, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/location/reverse", { query: { latitude: params.latitude, longitude: params.longitude, limit: params.limit, radius_m: params.radius_m } }, options);
  }

  /** Forward place search, proxied to the private Location service. `GET /location/search`, scope `location:read`. */
  locationSearch(params: { q: QueryValue; limit?: QueryValue; country?: QueryValue }, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/location/search", { query: { q: params.q, limit: params.limit, country: params.country } }, options);
  }

  /** Coordinate to IANA zone, proxied to the private Location service. `GET /location/timezone`, scope `location:read`. */
  locationTimezone(params: { latitude: QueryValue; longitude: QueryValue }, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/location/timezone", { query: { latitude: params.latitude, longitude: params.longitude } }, options);
  }

  /** `POST /moon-phases`, scope `panchanga:read`. */
  moonPhases(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/moon-phases", { body }, options);
  }

  /** Numerology compatibility facts of two people. `POST /numerology/compatibility`, scope `numerology:read`. */
  numerologyCompatibility(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/numerology/compatibility", { body }, options);
  }

  /** Core numbers (Chaldean by default, or Pythagorean). `POST /numerology/core`, scope `numerology:read`. */
  numerologyCore(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/numerology/core", { body }, options);
  }

  /** Personal year, month and day cycles. `POST /numerology/cycles`, scope `numerology:read`. */
  numerologyCycles(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/numerology/cycles", { body }, options);
  }

  /** The number of a mobile, vehicle or house number. `POST /numerology/everyday`, scope `numerology:read`. */
  numerologyEveryday(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/numerology/everyday", { body }, options);
  }

  /** Numbers of other spellings of a name. `POST /numerology/spellings`, scope `numerology:read`. */
  numerologySpellings(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/numerology/spellings", { body }, options);
  }

  /** One further topic's numbers, by id: birth_chart (Chaldean); life_stages, essence, name_in_depth or karmic_numbers (Pythagorean). `POST /numerology/topic`, scope `numerology:read`. */
  numerologyTopic(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/numerology/topic", { body }, options);
  }

  /** Tithi, vara, nakshatra, yoga and karana at one UTC instant. `POST /panchanga`, scope `panchanga:read`. */
  panchanga(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/panchanga", { body }, options);
  }

  /** Sidereal (True Lahiri) ecliptic longitudes at one UTC instant, for the requested bodies or a default nine. `POST /planetary-positions`, scope `charts:read`. */
  planetaryPositions(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/planetary-positions", { body }, options);
  }

  /** `POST /shadbala`, scope `strength:read`. */
  shadbala(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/shadbala", { body }, options);
  }

  /** The cards of a birth date, by name. `POST /tarot/birth-cards`, scope `tarot:read`. */
  tarotBirthCards(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/tarot/birth-cards", { body }, options);
  }

  /** The 78 cards: ids and names. `GET /tarot/cards`, scope `tarot:read`. */
  tarotCards(params: { lang?: QueryValue } = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/tarot/cards", { query: { lang: params.lang } }, options);
  }

  /** One card: its id and name. `GET /tarot/cards/{card_id}`, scope `tarot:read`. */
  tarotCardsCardId(params: { card_id: string; lang?: QueryValue }, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/tarot/cards/{card_id}", { path: { card_id: params.card_id }, query: { lang: params.lang } }, options);
  }

  /** A spread drawn at random: each position's card id and name, and whether it lies reversed. `POST /tarot/draw`, scope `tarot:read`. */
  tarotDraw(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/tarot/draw", { body }, options);
  }

  /** The spreads: ids, and positions by number and key. `GET /tarot/spreads`, scope `tarot:read`. */
  tarotSpreads(params: { lang?: QueryValue } = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/tarot/spreads", { query: { lang: params.lang } }, options);
  }

  /** The week's card for each sign, by name. `GET /tarot/week-cards`, scope `tarot:read`. */
  tarotWeekCards(params: { date?: QueryValue; lang?: QueryValue } = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/tarot/week-cards", { query: { date: params.date, lang: params.lang } }, options);
  }

  /** The midpoint composite chart (Townley) and its aspects. `POST /western/composite`, scope `western:read`. */
  westernComposite(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/composite", { body }, options);
  }

  /** The chart of the midpoint in time and place (Davison) and its aspects. `POST /western/davison`, scope `western:read`. */
  westernDavison(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/davison", { body }, options);
  }

  /** The Moon, Sun, Mercury, Venus and Mars across the birth chart on one local date. `POST /western/day`, scope `western:read`. */
  westernDay(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/day", { body }, options);
  }

  /** The windows in `days` days from `start` that the electional rules mark for the matter. `POST /western/good-days`, scope `western:read`. */
  westernGoodDays(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/good-days", { body }, options);
  }

  /** The horary chart for the moment and place, with the significators of the topic. `POST /western/horary`, scope `western:read`. */
  westernHorary(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/horary", { body }, options);
  }

  /** The return chart of the Moon to its natal longitude after `from`, compared with the birth chart. `POST /western/lunar-return`, scope `western:read`. */
  westernLunarReturn(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/lunar-return", { body }, options);
  }

  /** The Moon's phase, sign, void-of-course and next phases at the instant. `POST /western/moon`, scope `western:read`. */
  westernMoon(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/moon", { body }, options);
  }

  /** Planets, houses, angles, aspects, dignities and patterns of the birth chart, in the modern or the traditional layer. `POST /western/natal`, scope `western:read`. */
  westernNatal(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/natal", { body }, options);
  }

  /** The windows of the span that starts at `start`, across the birth chart. `POST /western/periods`, scope `western:read`. */
  westernPeriods(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/periods", { body }, options);
  }

  /** The secondary progressed chart (Leo) for `target_date` and its aspects to the birth chart. `POST /western/progressed`, scope `western:read`. */
  westernProgressed(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/progressed", { body }, options);
  }

  /** The planets' signs and motion at the instant. `POST /western/sky-now`, scope `western:read`. */
  westernSkyNow(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/sky-now", { body }, options);
  }

  /** The year from `start`: the eclipses and retrograde periods, placed in the birth chart's houses. `POST /western/sky-year`, scope `western:read`. */
  westernSkyYear(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/sky-year", { body }, options);
  }

  /** The return chart (Morin) of the Sun to its natal longitude in `year`, compared with the birth chart. `POST /western/solar-return`, scope `western:read`. */
  westernSolarReturn(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/solar-return", { body }, options);
  }

  /** Each chart's aspects to the other (Leo's aspects and orbs) and each one's bodies in the other's houses. `POST /western/synastry`, scope `western:read`. */
  westernSynastry(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/synastry", { body }, options);
  }

  /** The transit windows of 1 to 400 days from `start` to `end` across the birth chart. `POST /western/transits`, scope `western:read`. */
  westernTransits(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/transits", { body }, options);
  }
}
