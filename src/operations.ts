// GENERATED from the Ganakix OpenAPI file, openapi.public.v1.json
// (API 0.6.0, spec fe6c875212091c5b). Do not edit by hand: it is regenerated when the API changes.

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

  /** The lunar New Year that falls in the civil `year`, and each lunar month that holds a day of it: its lunar year's stem and branch, its number, whether it is a leap month, its first day (China Standard Time) and its length in days. `POST /bazi/lunar-calendar`, scope `bazi:read`. */
  baziLunarCalendar(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bazi/lunar-calendar", { body }, options);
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

  /** Each house's strength in virupas and rupas, by its method; `notes` are codes. `POST /bhava-bala`, scope `strength:read`. */
  bhavaBala(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bhava-bala", { body }, options);
  }

  /** The twelve bhavas by Sripati's midpoints, each with its sign and the grahas it holds. `POST /bhava-chalit`, scope `charts:read`. */
  bhavaChalit(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bhava-chalit", { body }, options);
  }

  /** Each house's span, its sign and occupants, and the grahas that sit in another house by the Chalit. `POST /bhava-spans`, scope `charts:read`. */
  bhavaSpans(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/bhava-spans", { body }, options);
  }

  /** `POST /birth-chart`, scope `charts:read`. */
  birthChart(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/birth-chart", { body }, options);
  }

  /** The routes of this version with their methods and credit prices. `GET /catalog`, scope `meta:read`. */
  catalog(params: Record<string, never> = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/catalog", {}, options);
  }

  /** For each sign, its Argala lines and whether a reverse Argala applies; and the Pachakadi roles, by their ids. `POST /chart-overlays`, scope `charts:read`. */
  chartOverlays(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/chart-overlays", { body }, options);
  }

  /** The eight kootas of two births, each with its score and the total out of 36, read from both Moons. `POST /compatibility`, scope `compatibility:read`. */
  compatibility(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/compatibility", { body }, options);
  }

  /** `POST /dasha`, scope `dasha:read`. */
  dasha(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/dasha", { body }, options);
  }

  /** The Mahadashas of the dasha named by `system`, from birth: lord or sign, years, start and end; `applies` is false where the system's own condition is not met. `POST /dasha-system`, scope `dasha:read`. */
  dashaSystem(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/dasha-system", { body }, options);
  }

  /** Each day from `from` for `days` days at the place, read for each birth. `POST /day-range`, scope `panchanga:read`. */
  dayRange(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/day-range", { body }, options);
  }

  /** Each period of `date` (today without one) at the place, with its start and end on the place's clock. `POST /day-timings`, scope `panchanga:read`. */
  dayTimings(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/day-timings", { body }, options);
  }

  /** The moments in `days` days from `from` when `graha` reaches `degree`, on the reader's clock. `POST /degree-search`, scope `transit:read`. */
  degreeSearch(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/degree-search", { body }, options);
  }

  /** `POST /divisional-chart`, scope `charts:read`. */
  divisionalChart(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/divisional-chart", { body }, options);
  }

  /** The next or previous eclipse, or every eclipse within a window, with its type, its greatest instant and its magnitudes. `POST /eclipses`, scope `panchanga:read`. */
  eclipses(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/eclipses", { body }, options);
  }

  /** Store one rating of a route, with optional text, for the key's account. `POST /feedback`, scope `meta:read`. */
  feedback(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/feedback", { body }, options);
  }

  /** The Lagna and the nine grahas in each of the finer vargas, by sign. `POST /fine-vargas`, scope `charts:read`. */
  fineVargas(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/fine-vargas", { body }, options);
  }

  /** The Ghatak table row for the natal Moon sign, and the favourable signs with their lords and days. `POST /ghatak-favorable`, scope `charts:read`. */
  ghatakFavorable(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/ghatak-favorable", { body }, options);
  }

  /** Each requested Lot's longitude and sign under the ruleset, reversed by sect where the ruleset says so. `POST /hellenistic/lots/calculate`, scope `hellenistic:read`. */
  hellenisticLotsCalculate(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/hellenistic/lots/calculate", { body }, options);
  }

  /** The profected sign and its lord, the lord of the year, for the year of life the target instant falls in. `POST /hellenistic/profections/annual`, scope `hellenistic:read`. */
  hellenisticProfectionsAnnual(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/hellenistic/profections/annual", { body }, options);
  }

  /** One profected sign and lord of the year per year of life, from `start_age` to `end_age`. `POST /hellenistic/profections/timeline`, scope `hellenistic:read`. */
  hellenisticProfectionsTimeline(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/hellenistic/profections/timeline", { body }, options);
  }

  /** Sect, lots, the annual profection and zodiacal releasing at `at` (each technique on request), on the whole-sign chart. `POST /hellenistic/reading`, scope `hellenistic:read`. */
  hellenisticReading(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/hellenistic/reading", { body }, options);
  }

  /** The birth's and the partner's whole-sign charts, sect and lots, side by side. `POST /hellenistic/relationship`, scope `hellenistic:read`. */
  hellenisticRelationship(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/hellenistic/relationship", { body }, options);
  }

  /** Each ruleset id the Hellenistic routes take, shipped, reserved or rejected. `GET /hellenistic/rulesets`, scope `hellenistic:read`. */
  hellenisticRulesets(params: Record<string, never> = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/hellenistic/rulesets", {}, options);
  }

  /** The chart's sect and the sect light. `POST /hellenistic/sect`, scope `hellenistic:read`. */
  hellenisticSect(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/hellenistic/sect", { body }, options);
  }

  /** The period at each level, down to `through_level`, that the target instant falls in, released from the Lot asked. `POST /hellenistic/zodiacal-releasing/active`, scope `hellenistic:read`. */
  hellenisticZodiacalReleasingActive(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/hellenistic/zodiacal-releasing/active", { body }, options);
  }

  /** The periods down to `through_level` from `start_days` to `end_days` after birth, released from the Lot asked, at most `max_periods` of them. `POST /hellenistic/zodiacal-releasing/timeline`, scope `hellenistic:read`. */
  hellenisticZodiacalReleasingTimeline(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/hellenistic/zodiacal-releasing/timeline", { body }, options);
  }

  /** The KP horary (prashna) chart for a number from the querent, cast for the moment and place asked. `POST /horary`, scope `kp:read`. */
  horary(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/horary", { body }, options);
  }

  /** `POST /houses`, scope `charts:read`. */
  houses(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/houses", { body }, options);
  }

  /** The Indu Lagna's sign and lord, with the Lagna's and the Moon's signs and the ninth signs it is counted from. `POST /indu-lagna`, scope `charts:read`. */
  induLagna(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/indu-lagna", { body }, options);
  }

  /** The Karakamsha and the twelfth from it, and the graha the Ishta devata is read from, by their ids. `POST /ishta-devata`, scope `jaimini:read`. */
  ishtaDevata(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/ishta-devata", { body }, options);
  }

  /** Each graha's Ishta and Kashta phala in virupas, from its exaltation and Chesta rays. `POST /ishta-kashta`, scope `strength:read`. */
  ishtaKashta(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/ishta-kashta", { body }, options);
  }

  /** The Varnada Lagna, each graha's pada and the Pranapada; the Pranapada is null when `birth_time_exact` is false. `POST /jaimini-points`, scope `jaimini:read`. */
  jaiminiPoints(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/jaimini-points", { body }, options);
  }

  /** `present`, the rule it was read by, the direction, and Rahu's and Ketu's signs. `POST /kaal-sarp`, scope `yoga:read`. */
  kaalSarp(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/kaal-sarp", { body }, options);
  }

  /** The chakra's places and the grahas in each on `date`, against the birth chart. `POST /kalanala`, scope `charts:read`. */
  kalanala(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/kalanala", { body }, options);
  }

  /** The Krishnamurti Paddhati chart of a birth: the cusps and planets with their star and sub lords. `POST /kp`, scope `kp:read`. */
  kp(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/kp", { body }, options);
  }

  /** The KP Vimshottari periods of a birth, from the Moon's position in the KP frame. `POST /kp-dasha`, scope `kp:read`. */
  kpDasha(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/kp-dasha", { body }, options);
  }

  /** The ruling planets at the moment (now without one), by their ids. `POST /kp-moment`, scope `kp:read`. */
  kpMoment(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/kp-moment", { body }, options);
  }

  /** The houses Rahu and Ketu signify by KP rules: their own placement, their star lord, their sign lord and the planets they conjoin or are aspected by. `POST /kp-node-signification`, scope `kp:read`. */
  kpNodeSignification(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/kp-node-signification", { body }, options);
  }

  /** For each sidereal longitude, its sign lord, star lord, sub lord and sub-sub lord. `POST /kp-position`, scope `kp:read`. */
  kpPosition(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/kp-position", { body }, options);
  }

  /** Each requested body's sidereal longitude at one instant with its KP sign, star, sub and sub-sub lords. `POST /kp-transit`, scope `kp:read`. */
  kpTransit(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/kp-transit", { body }, options);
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

  /** Each pair of grahas' relation, by their ids. `POST /maitri-table`, scope `charts:read`. */
  maitriTable(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/maitri-table", { body }, options);
  }

  /** Whether Mars forms Mangal dosha in one chart, and the cancellation rules the chosen profile applies. `POST /manglik`, scope `compatibility:read`. */
  manglik(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/manglik", { body }, options);
  }

  /** `POST /moon-phases`, scope `panchanga:read`. */
  moonPhases(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/moon-phases", { body }, options);
  }

  /** The Koota facts that two Moon signs alone give. `POST /moon-sign-matching`, scope `compatibility:read`. */
  moonSignMatching(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/moon-sign-matching", { body }, options);
  }

  /** Rahu kalam, yamaganda, gulika kalam, abhijit, brahma, vijaya and nishita kala for the civil day of the instant at the place. `POST /muhurta`, scope `muhurta:read`. */
  muhurta(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/muhurta", { body }, options);
  }

  /** The dates in the next `days` days on which `act` is classically allowed at the place. `POST /muhurta-act-dates`, scope `muhurta:read`. */
  muhurtaActDates(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/muhurta-act-dates", { body }, options);
  }

  /** The dates and windows for `activity` from `from`, checked against the people the occasion names (bride and groom, householder, traveller or child). `POST /muhurta-dates`, scope `muhurta:read`. */
  muhurtaDates(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/muhurta-dates", { body }, options);
  }

  /** Each occurrence of the named muhurta from the instant onward, within the window, at the place. `POST /muhurta-search`, scope `muhurta:read`. */
  muhurtaSearch(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/muhurta-search", { body }, options);
  }

  /** The chart's grahas by nakshatra, by their ids. `POST /nakshatra-matrix`, scope `charts:read`. */
  nakshatraMatrix(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/nakshatra-matrix", { body }, options);
  }

  /** The Koota facts that the nakshatra padas of two names' first sounds give. `POST /name-matching`, scope `compatibility:read`. */
  nameMatching(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/name-matching", { body }, options);
  }

  /** Exactly one of: the one sound it opens with, the sounds the table leaves open, or none. `POST /name-read`, scope `compatibility:read`. */
  nameRead(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/name-read", { body }, options);
  }

  /** The name sounds of the avakahada table, each with its nakshatra pada and sign. `POST /name-sounds`, scope `compatibility:read`. */
  nameSounds(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/name-sounds", { body }, options);
  }

  /** The nine taras counted from the Moon's nakshatra, with the nakshatras in each, by their ids. `POST /navatara`, scope `charts:read`. */
  navatara(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/navatara", { body }, options);
  }

  /** From `from` (today without one): the coming phases and the next eclipse visible at the place. `POST /next-sky-events`, scope `panchanga:read`. */
  nextSkyEvents(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/next-sky-events", { body }, options);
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

  /** Each check's convention, whether it is present and, for the Pitra dosha, its level. `POST /other-afflictions`, scope `yoga:read`. */
  otherAfflictions(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/other-afflictions", { body }, options);
  }

  /** Tithi, vara, nakshatra, yoga and karana at one UTC instant. `POST /panchanga`, scope `panchanga:read`. */
  panchanga(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/panchanga", { body }, options);
  }

  /** The current tithi, vara, nakshatra, yoga and karana at the instant, and each change of them within the window, at the place. `POST /panchanga-transitions`, scope `panchanga:read`. */
  panchangaTransitions(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/panchanga-transitions", { body }, options);
  }

  /** The sign ingresses, retrograde and direct stations and conjunctions of one body within the window after the instant. `POST /planetary-events`, scope `transit:read`. */
  planetaryEvents(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/planetary-events", { body }, options);
  }

  /** Sidereal (True Lahiri) ecliptic longitudes at one UTC instant, for the requested bodies or a default nine. `POST /planetary-positions`, scope `charts:read`. */
  planetaryPositions(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/planetary-positions", { body }, options);
  }

  /** The chart cast at `asked_at` at the place, and for the question's kind each verse's conditions, formed or not; never added up into a verdict. `POST /prashna`, scope `charts:read`. */
  prashna(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/prashna", { body }, options);
  }

  /** The day in each regional calendar at the moment (now without one). `POST /regional-calendars`, scope `panchanga:read`. */
  regionalCalendars(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/regional-calendars", { body }, options);
  }

  /** The next occurrence of each requested event kind after the instant, at the place, within the search window; an event that does not occur in the window says why. `POST /rise-set`, scope `panchanga:read`. */
  riseSet(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/rise-set", { body }, options);
  }

  /** Whether Saturn, at the instant asked, is in sade sati from the natal Moon: the phase, the natal Moon sign and Saturn's house from the Moon. `POST /sade-sati`, scope `transit:read`. */
  sadeSati(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/sade-sati", { body }, options);
  }

  /** The Sarvatobhadra chakra rulesets. `GET /sarvatobhadra/rulesets`, scope `sarvatobhadra:read`. */
  sarvatobhadraRulesets(params: Record<string, never> = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/sarvatobhadra/rulesets", {}, options);
  }

  /** Saturn's house from the natal Moon at the instant asked, and whether that is ashtama, kantaka or ardhashtama shani. `POST /saturn-transits`, scope `transit:read`. */
  saturnTransits(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/saturn-transits", { body }, options);
  }

  /** `POST /shadbala`, scope `strength:read`. */
  shadbala(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/shadbala", { body }, options);
  }

  /** The Sun's sidereal sign as the solar month, the sankrantis within the window, the ayana and the ritu. `POST /solar-calendar`, scope `panchanga:read`. */
  solarCalendar(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/solar-calendar", { body }, options);
  }

  /** The calling key's prefix, plan, daily and monthly quotas, per-minute rate and burst. `GET /status`, scope `meta:read`. */
  status(params: Record<string, never> = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/status", {}, options);
  }

  /** The running Tajika month and day: each with its starts and ends on the birthplace's clock. `POST /tajika-month-day`, scope `charts:read`. */
  tajikaMonthDay(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/tajika-month-day", { body }, options);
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

  /** One card for a date (today, UTC, when none is sent), fixed by the date and, when sent, the developer's seed: the same date and seed give the same card to anyone. `POST /tarot/daily`, scope `tarot:read`. */
  tarotDaily(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/tarot/daily", { body }, options);
  }

  /** A spread drawn at random: each position's card id and name, and whether it lies reversed. `POST /tarot/draw`, scope `tarot:read`. */
  tarotDraw(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/tarot/draw", { body }, options);
  }

  /** count cards dealt from the 78 in order, each with whether it lies reversed. `POST /tarot/shuffle`, scope `tarot:read`. */
  tarotShuffle(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/tarot/shuffle", { body }, options);
  }

  /** The spreads: ids, and positions by number and key. `GET /tarot/spreads`, scope `tarot:read`. */
  tarotSpreads(params: { lang?: QueryValue } = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/tarot/spreads", { query: { lang: params.lang } }, options);
  }

  /** The week's card for each sign, by name. `GET /tarot/week-cards`, scope `tarot:read`. */
  tarotWeekCards(params: { date?: QueryValue; lang?: QueryValue } = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/tarot/week-cards", { query: { date: params.date, lang: params.lang } }, options);
  }

  /** Each of the ten Poruthams for the bride and the groom, from their Moon nakshatras. `POST /ten-poruthams`, scope `compatibility:read`. */
  tenPoruthams(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/ten-poruthams", { body }, options);
  }

  /** The day the thousandth Moon since birth is reached, on the place's clock. `POST /thousand-moons`, scope `panchanga:read`. */
  thousandMoons(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/thousand-moons", { body }, options);
  }

  /** The moment the Sun and Moon return to the birth tithi in `target_year` (the year running now without one), and its chart. `POST /tithi-pravesha`, scope `charts:read`. */
  tithiPravesha(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/tithi-pravesha", { body }, options);
  }

  /** The transiting planets at one instant, each with the house it occupies counted from the natal reference (the Moon by default) and its vedha. `POST /transit`, scope `transit:read`. */
  transit(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/transit", { body }, options);
  }

  /** Each change from `start` for `days` days, on the reader's clock, against the birth chart. `POST /transit-calendar`, scope `transit:read`. */
  transitCalendar(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/transit-calendar", { body }, options);
  }

  /** The events of one planet's transit within a window, each with the sign entered, its house from the natal reference and the vedha that obstructs it. `POST /transit-events`, scope `transit:read`. */
  transitEvents(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/transit-events", { body }, options);
  }

  /** Gulika's and Mandi's longitudes and signs, and whether the birth is by day. `POST /upagraha`, scope `charts:read`. */
  upagraha(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/upagraha", { body }, options);
  }

  /** The solar return of `target_year` (the year running now without one): its chart, Muntha and year lord; `matter_house` asks one life area. `POST /varshaphala`, scope `charts:read`. */
  varshaphala(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/varshaphala", { body }, options);
  }

  /** The Vastu marma rulesets. `GET /vastu/marma/rulesets`, scope `vastu:read`. */
  vastuMarmaRulesets(params: Record<string, never> = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/vastu/marma/rulesets", {}, options);
  }

  /** The Vastu rulesets. `GET /vastu/rulesets`, scope `vastu:read`. */
  vastuRulesets(params: Record<string, never> = {}, options?: CallOptions): Promise<Envelope> {
    return this.call("GET", "/vastu/rulesets", {}, options);
  }

  /** Each graha's strength out of 20 in each scheme; `notes` are codes. `POST /vimsopaka`, scope `strength:read`. */
  vimsopaka(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/vimsopaka", { body }, options);
  }

  /** The six special nakshatras from the birth star with the grahas in each at noon on `date`, and the birth grahas in a pushkara degree. `POST /vital-stars`, scope `charts:read`. */
  vitalStars(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/vital-stars", { body }, options);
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

  /** The birth chart, or a solar or lunar return, in the sidereal zodiac (Fagan-Bradley); `chart` picks `natal` (the default), `solar_return` (with `year`) or `lunar_return` (with `from` and `from_timezone`). `POST /western/sidereal`, scope `western:read`. */
  westernSidereal(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/sidereal", { body }, options);
  }

  /** Each sign's element, modality and traditional ruler, and the angle between the two signs (the same sign, sextile, square, trine, opposition or disjunct), in the tropical zodiac. `POST /western/sign-pair`, scope `western:read`. */
  westernSignPair(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/sign-pair", { body }, options);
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

  /** The tropical sign the Sun stands in at `datetime_utc`, with the sign's element, modality and traditional ruler, the Sun's longitude, and the exact UTC instants of the Sun's ingress into this sign and into the next one (for a birth on a cusp day). `POST /western/sun-sign`, scope `western:read`. */
  westernSunSign(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/sun-sign", { body }, options);
  }

  /** Each chart's aspects to the other (Leo's aspects and orbs) and each one's bodies in the other's houses. `POST /western/synastry`, scope `western:read`. */
  westernSynastry(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/synastry", { body }, options);
  }

  /** The transit windows of 1 to 400 days from `start` to `end` across the birth chart. `POST /western/transits`, scope `western:read`. */
  westernTransits(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/western/transits", { body }, options);
  }

  /** The yogas the engine evaluates for a birth chart. `POST /yogas`, scope `yoga:read`. */
  yogas(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/yogas", { body }, options);
  }

  /** The eight Yoginis' Mahadashas from birth: Yogini, lord, years, start and end, and the balance at birth. `POST /yogini-dasha`, scope `dasha:read`. */
  yoginiDasha(body: Record<string, unknown>, options?: CallOptions): Promise<Envelope> {
    return this.call("POST", "/yogini-dasha", { body }, options);
  }
}
