/*  World countries and their capitals, with difficulty tiers.
 *  tier 1 = Easy (~30 well-known), tier 2 = Medium additions, tier 3 = Hard additions
 *  Easy mode  = tier <= 1  (~30 countries)
 *  Medium mode = tier <= 2  (~75 countries)
 *  Hard mode  = all entries (~155 countries)
 *
 *  Uses the same { state, capital, alts } shape as the US data
 *  so the game engine works unchanged.
 */
var COUNTRIES = [

  /* ══════════════════════════════════════════════
     EUROPE
     ══════════════════════════════════════════════ */
  /* tier 1 — Easy */
  { state: 'United Kingdom', capital: 'London', alts: ['UK'], tier: 1 },
  { state: 'France', capital: 'Paris', tier: 1 },
  { state: 'Germany', capital: 'Berlin', tier: 1 },
  { state: 'Spain', capital: 'Madrid', tier: 1 },
  { state: 'Italy', capital: 'Rome', alts: ['Roma'], tier: 1 },
  { state: 'Greece', capital: 'Athens', tier: 1 },
  { state: 'Sweden', capital: 'Stockholm', tier: 1 },
  { state: 'Switzerland', capital: 'Bern', alts: ['Berne'], tier: 1 },
  { state: 'Poland', capital: 'Warsaw', alts: ['Warszawa'], tier: 1 },
  { state: 'Ireland', capital: 'Dublin', tier: 1 },

  /* tier 2 — Medium additions */
  { state: 'Portugal', capital: 'Lisbon', alts: ['Lisboa'], tier: 2 },
  { state: 'Netherlands', capital: 'Amsterdam', tier: 2 },
  { state: 'Belgium', capital: 'Brussels', tier: 2 },
  { state: 'Austria', capital: 'Vienna', alts: ['Wien'], tier: 2 },
  { state: 'Norway', capital: 'Oslo', tier: 2 },
  { state: 'Denmark', capital: 'Copenhagen', tier: 2 },
  { state: 'Finland', capital: 'Helsinki', tier: 2 },
  { state: 'Czech Republic', capital: 'Prague', alts: ['Praha'], tier: 2 },
  { state: 'Hungary', capital: 'Budapest', tier: 2 },
  { state: 'Romania', capital: 'Bucharest', alts: ['Bucuresti'], tier: 2 },
  { state: 'Ukraine', capital: 'Kyiv', alts: ['Kiev'], tier: 2 },
  { state: 'Croatia', capital: 'Zagreb', tier: 2 },
  { state: 'Serbia', capital: 'Belgrade', tier: 2 },

  /* tier 3 — Hard additions */
  { state: 'Iceland', capital: 'Reykjavik', alts: ['Reykjav\u00edk'], tier: 3 },
  { state: 'Luxembourg', capital: 'Luxembourg City', alts: ['Luxembourg'], tier: 3 },
  { state: 'Liechtenstein', capital: 'Vaduz', tier: 3 },
  { state: 'Monaco', capital: 'Monaco', tier: 3 },
  { state: 'Andorra', capital: 'Andorra la Vella', tier: 3 },
  { state: 'Malta', capital: 'Valletta', tier: 3 },
  { state: 'San Marino', capital: 'San Marino', tier: 3 },
  { state: 'Vatican City', capital: 'Vatican City', tier: 3 },
  { state: 'Estonia', capital: 'Tallinn', tier: 3 },
  { state: 'Latvia', capital: 'Riga', tier: 3 },
  { state: 'Lithuania', capital: 'Vilnius', tier: 3 },
  { state: 'Slovenia', capital: 'Ljubljana', tier: 3 },
  { state: 'Slovakia', capital: 'Bratislava', tier: 3 },
  { state: 'Bulgaria', capital: 'Sofia', tier: 3 },
  { state: 'North Macedonia', capital: 'Skopje', tier: 3 },
  { state: 'Albania', capital: 'Tirana', alts: ['Tirane', 'Tiran\u00eb'], tier: 3 },
  { state: 'Bosnia and Herzegovina', capital: 'Sarajevo', tier: 3 },
  { state: 'Montenegro', capital: 'Podgorica', tier: 3 },
  { state: 'Kosovo', capital: 'Pristina', alts: ['Prishtina', 'Pri\u0161tina'], tier: 3 },
  { state: 'Moldova', capital: 'Chisinau', alts: ['Chi\u0219in\u0103u', 'Kishinev'], tier: 3 },
  { state: 'Belarus', capital: 'Minsk', tier: 3 },
  { state: 'Georgia', capital: 'Tbilisi', tier: 3 },
  { state: 'Armenia', capital: 'Yerevan', tier: 3 },
  { state: 'Azerbaijan', capital: 'Baku', tier: 3 },
  { state: 'Cyprus', capital: 'Nicosia', tier: 3 },

  /* ══════════════════════════════════════════════
     ASIA
     ══════════════════════════════════════════════ */
  /* tier 1 — Easy */
  { state: 'China', capital: 'Beijing', alts: ['Peking'], tier: 1 },
  { state: 'Japan', capital: 'Tokyo', tier: 1 },
  { state: 'South Korea', capital: 'Seoul', tier: 1 },
  { state: 'India', capital: 'New Delhi', tier: 1 },
  { state: 'Thailand', capital: 'Bangkok', tier: 1 },

  /* tier 2 — Medium additions */
  { state: 'Indonesia', capital: 'Jakarta', tier: 2 },
  { state: 'Vietnam', capital: 'Hanoi', tier: 2 },
  { state: 'Philippines', capital: 'Manila', tier: 2 },
  { state: 'Malaysia', capital: 'Kuala Lumpur', tier: 2 },
  { state: 'Singapore', capital: 'Singapore', tier: 2 },
  { state: 'Taiwan', capital: 'Taipei', tier: 2 },
  { state: 'Pakistan', capital: 'Islamabad', tier: 2 },
  { state: 'Bangladesh', capital: 'Dhaka', alts: ['Dacca'], tier: 2 },
  { state: 'Sri Lanka', capital: 'Colombo', alts: ['Sri Jayawardenepura Kotte'], tier: 2 },
  { state: 'Nepal', capital: 'Kathmandu', tier: 2 },
  { state: 'Mongolia', capital: 'Ulaanbaatar', alts: ['Ulan Bator'], tier: 2 },
  { state: 'Cambodia', capital: 'Phnom Penh', tier: 2 },

  /* tier 3 — Hard additions */
  { state: 'Bhutan', capital: 'Thimphu', tier: 3 },
  { state: 'Laos', capital: 'Vientiane', tier: 3 },
  { state: 'Myanmar', capital: 'Naypyidaw', alts: ['Nay Pyi Taw'], tier: 3 },
  { state: 'Brunei', capital: 'Bandar Seri Begawan', tier: 3 },
  { state: 'Timor-Leste', capital: 'Dili', alts: ['East Timor'], tier: 3 },
  { state: 'Maldives', capital: 'Male', alts: ['Mal\u00e9'], tier: 3 },
  { state: 'Uzbekistan', capital: 'Tashkent', tier: 3 },
  { state: 'Turkmenistan', capital: 'Ashgabat', alts: ['Ashkhabad'], tier: 3 },
  { state: 'Kyrgyzstan', capital: 'Bishkek', tier: 3 },
  { state: 'Tajikistan', capital: 'Dushanbe', tier: 3 },

  /* ══════════════════════════════════════════════
     MIDDLE EAST
     ══════════════════════════════════════════════ */
  /* tier 1 — Easy */
  { state: 'Turkey', capital: 'Ankara', tier: 1 },
  { state: 'Israel', capital: 'Jerusalem', tier: 1 },
  { state: 'Saudi Arabia', capital: 'Riyadh', tier: 1 },

  /* tier 2 — Medium additions */
  { state: 'United Arab Emirates', capital: 'Abu Dhabi', tier: 2 },
  { state: 'Iran', capital: 'Tehran', tier: 2 },
  { state: 'Iraq', capital: 'Baghdad', tier: 2 },
  { state: 'Jordan', capital: 'Amman', tier: 2 },
  { state: 'Lebanon', capital: 'Beirut', tier: 2 },

  /* tier 3 — Hard additions */
  { state: 'Kuwait', capital: 'Kuwait City', tier: 3 },
  { state: 'Qatar', capital: 'Doha', tier: 3 },
  { state: 'Bahrain', capital: 'Manama', tier: 3 },
  { state: 'Oman', capital: 'Muscat', tier: 3 },
  { state: 'Yemen', capital: 'Sanaa', alts: ["Sana'a"], tier: 3 },
  { state: 'Syria', capital: 'Damascus', tier: 3 },

  /* ══════════════════════════════════════════════
     AFRICA
     ══════════════════════════════════════════════ */
  /* tier 1 — Easy */
  { state: 'Egypt', capital: 'Cairo', tier: 1 },
  { state: 'South Africa', capital: 'Pretoria', alts: ['Cape Town', 'Bloemfontein'], tier: 1 },

  /* tier 2 — Medium additions */
  { state: 'Nigeria', capital: 'Abuja', tier: 2 },
  { state: 'Kenya', capital: 'Nairobi', tier: 2 },
  { state: 'Ethiopia', capital: 'Addis Ababa', tier: 2 },
  { state: 'Ghana', capital: 'Accra', tier: 2 },
  { state: 'Morocco', capital: 'Rabat', tier: 2 },
  { state: 'Tanzania', capital: 'Dodoma', alts: ['Dar es Salaam'], tier: 2 },
  { state: 'Algeria', capital: 'Algiers', tier: 2 },
  { state: 'Tunisia', capital: 'Tunis', tier: 2 },
  { state: 'Senegal', capital: 'Dakar', tier: 2 },
  { state: 'Rwanda', capital: 'Kigali', tier: 2 },

  /* tier 3 — Hard additions */
  { state: 'Uganda', capital: 'Kampala', tier: 3 },
  { state: 'Mozambique', capital: 'Maputo', tier: 3 },
  { state: 'Madagascar', capital: 'Antananarivo', tier: 3 },
  { state: 'Cameroon', capital: 'Yaounde', alts: ['Yaound\u00e9'], tier: 3 },
  { state: 'Ivory Coast', capital: 'Yamoussoukro', alts: ["C\u00f4te d'Ivoire"], tier: 3 },
  { state: 'Angola', capital: 'Luanda', tier: 3 },
  { state: 'Zambia', capital: 'Lusaka', tier: 3 },
  { state: 'Zimbabwe', capital: 'Harare', tier: 3 },
  { state: 'Botswana', capital: 'Gaborone', tier: 3 },
  { state: 'Namibia', capital: 'Windhoek', tier: 3 },
  { state: 'Libya', capital: 'Tripoli', tier: 3 },
  { state: 'Sudan', capital: 'Khartoum', tier: 3 },
  { state: 'South Sudan', capital: 'Juba', tier: 3 },
  { state: 'DR Congo', capital: 'Kinshasa', alts: ['Democratic Republic of the Congo'], tier: 3 },
  { state: 'Republic of the Congo', capital: 'Brazzaville', alts: ['Congo'], tier: 3 },
  { state: 'Mali', capital: 'Bamako', tier: 3 },
  { state: 'Burkina Faso', capital: 'Ouagadougou', tier: 3 },
  { state: 'Niger', capital: 'Niamey', tier: 3 },
  { state: 'Chad', capital: "N'Djamena", alts: ['Ndjamena'], tier: 3 },
  { state: 'Somalia', capital: 'Mogadishu', tier: 3 },
  { state: 'Eritrea', capital: 'Asmara', tier: 3 },
  { state: 'Djibouti', capital: 'Djibouti', tier: 3 },
  { state: 'Sierra Leone', capital: 'Freetown', tier: 3 },
  { state: 'Liberia', capital: 'Monrovia', tier: 3 },
  { state: 'Togo', capital: 'Lome', alts: ['Lom\u00e9'], tier: 3 },
  { state: 'Benin', capital: 'Porto-Novo', alts: ['Cotonou'], tier: 3 },
  { state: 'Gabon', capital: 'Libreville', tier: 3 },
  { state: 'Malawi', capital: 'Lilongwe', tier: 3 },
  { state: 'Mauritius', capital: 'Port Louis', tier: 3 },
  { state: 'Eswatini', capital: 'Mbabane', alts: ['Lobamba', 'Swaziland'], tier: 3 },
  { state: 'Lesotho', capital: 'Maseru', tier: 3 },
  { state: 'Comoros', capital: 'Moroni', tier: 3 },
  { state: 'Cape Verde', capital: 'Praia', alts: ['Cabo Verde'], tier: 3 },
  { state: 'Equatorial Guinea', capital: 'Malabo', tier: 3 },
  { state: 'Guinea', capital: 'Conakry', tier: 3 },
  { state: 'Guinea-Bissau', capital: 'Bissau', tier: 3 },
  { state: 'Central African Republic', capital: 'Bangui', tier: 3 },
  { state: 'Mauritania', capital: 'Nouakchott', tier: 3 },
  { state: 'Gambia', capital: 'Banjul', tier: 3 },
  { state: 'Sao Tome and Principe', capital: 'Sao Tome', alts: ['S\u00e3o Tom\u00e9'], tier: 3 },
  { state: 'Seychelles', capital: 'Victoria', tier: 3 },

  /* ══════════════════════════════════════════════
     AMERICAS
     ══════════════════════════════════════════════ */
  /* tier 1 — Easy */
  { state: 'Canada', capital: 'Ottawa', tier: 1 },
  { state: 'Mexico', capital: 'Mexico City', tier: 1 },
  { state: 'Brazil', capital: 'Brasilia', tier: 1 },
  { state: 'Argentina', capital: 'Buenos Aires', tier: 1 },
  { state: 'Colombia', capital: 'Bogota', alts: ['Bogot\u00e1'], tier: 1 },
  { state: 'Peru', capital: 'Lima', tier: 1 },
  { state: 'Cuba', capital: 'Havana', alts: ['La Habana'], tier: 1 },

  /* tier 2 — Medium additions */
  { state: 'Chile', capital: 'Santiago', tier: 2 },
  { state: 'Venezuela', capital: 'Caracas', tier: 2 },
  { state: 'Jamaica', capital: 'Kingston', tier: 2 },
  { state: 'Costa Rica', capital: 'San Jose', alts: ['San Jos\u00e9'], tier: 2 },
  { state: 'Panama', capital: 'Panama City', tier: 2 },
  { state: 'Ecuador', capital: 'Quito', tier: 2 },
  { state: 'Uruguay', capital: 'Montevideo', tier: 2 },

  /* tier 3 — Hard additions */
  { state: 'Bolivia', capital: 'Sucre', alts: ['La Paz'], tier: 3 },
  { state: 'Paraguay', capital: 'Asuncion', alts: ['Asunci\u00f3n'], tier: 3 },
  { state: 'Guatemala', capital: 'Guatemala City', tier: 3 },
  { state: 'Honduras', capital: 'Tegucigalpa', tier: 3 },
  { state: 'El Salvador', capital: 'San Salvador', tier: 3 },
  { state: 'Nicaragua', capital: 'Managua', tier: 3 },
  { state: 'Dominican Republic', capital: 'Santo Domingo', tier: 3 },
  { state: 'Haiti', capital: 'Port-au-Prince', tier: 3 },
  { state: 'Trinidad and Tobago', capital: 'Port of Spain', tier: 3 },
  { state: 'Guyana', capital: 'Georgetown', tier: 3 },
  { state: 'Suriname', capital: 'Paramaribo', tier: 3 },
  { state: 'Belize', capital: 'Belmopan', tier: 3 },
  { state: 'Barbados', capital: 'Bridgetown', tier: 3 },
  { state: 'Bahamas', capital: 'Nassau', tier: 3 },

  /* ══════════════════════════════════════════════
     OCEANIA
     ══════════════════════════════════════════════ */
  /* tier 1 — Easy */
  { state: 'Australia', capital: 'Canberra', tier: 1 },
  { state: 'New Zealand', capital: 'Wellington', tier: 1 },

  /* tier 3 — Hard additions */
  { state: 'Fiji', capital: 'Suva', tier: 3 },
  { state: 'Papua New Guinea', capital: 'Port Moresby', tier: 3 },
  { state: 'Samoa', capital: 'Apia', tier: 3 },
  { state: 'Tonga', capital: "Nuku'alofa", alts: ['Nukualofa'], tier: 3 },
  { state: 'Vanuatu', capital: 'Port Vila', tier: 3 },
  { state: 'Solomon Islands', capital: 'Honiara', tier: 3 },
  { state: 'Kiribati', capital: 'Tarawa', alts: ['South Tarawa'], tier: 3 },
  { state: 'Tuvalu', capital: 'Funafuti', tier: 3 },
  { state: 'Palau', capital: 'Ngerulmud', tier: 3 },
  { state: 'Marshall Islands', capital: 'Majuro', tier: 3 },
  { state: 'Micronesia', capital: 'Palikir', tier: 3 },
  { state: 'Nauru', capital: 'Yaren', tier: 3 },

  /* ══════════════════════════════════════════════
     RUSSIA & CENTRAL ASIA
     ══════════════════════════════════════════════ */
  /* tier 1 — Easy */
  { state: 'Russia', capital: 'Moscow', alts: ['Moskva'], tier: 1 },

  /* tier 2 — Medium additions */
  { state: 'Kazakhstan', capital: 'Astana', tier: 2 }
];
