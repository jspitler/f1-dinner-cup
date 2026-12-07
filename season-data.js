// Maintain season rosters and calendars here. 2026 schedule preserved from original app.
const {teamColors, jolpica_DRIVER_ID_ALIASES, SEASONS} = (() => {
const teamColors = {
  alpine:       { bg: "#061a4d", fg: "#FF88BD" },
  aston_martin: { bg: "#00665e", fg: "#b9c600" },
  audi:         { bg: "#101319", fg: "#ffffff" },
  cadillac:     { bg: "#ffffff", fg: "#000000" },
  ferrari:      { bg: "#da291c", fg: "#ffffff" },
  haas:         { bg: "#e6002d", fg: "#000000" },
  mclaren:      { bg: "#ff8000", fg: "#111111" },
  mercedes:     { bg: "#00f5d0", fg: "#111111" },
  rb:           { bg: "#070b36", fg: "#ffffff" },
  red_bull:     { bg: "#00162b", fg: "#db0a40" },
  williams:     { bg: "#041E42", fg: "#00A3E0" }
};

const jolpica_DRIVER_ID_ALIASES = {
  rafael_camara: "camara",
  verstappen: "max_verstappen",
  lindblad: "arvid_lindblad",
  arvid_lindblad: "arvid_lindblad",
  bortoletto: "bortoleto"
};


const SEASONS = {
  "2026": {
    "drivers": [
      {
        "driverId": "tsunoda",
        "displayName": "Yuki Tsunoda"
      },
      {
        "driverId": "camara",
        "displayName": "Rafael Câmara"
      },
      {
        "driverId": "norris",
        "displayName": "Lando Norris"
      },
      {
        "driverId": "piastri",
        "displayName": "Oscar Piastri"
      },
      {
        "driverId": "leclerc",
        "displayName": "Charles Leclerc"
      },
      {
        "driverId": "hamilton",
        "displayName": "Lewis Hamilton"
      },
      {
        "driverId": "max_verstappen",
        "displayName": "Max Verstappen"
      },
      {
        "driverId": "hadjar",
        "displayName": "Isack Hadjar"
      },
      {
        "driverId": "russell",
        "displayName": "George Russell"
      },
      {
        "driverId": "antonelli",
        "displayName": "Kimi Antonelli"
      },
      {
        "driverId": "alonso",
        "displayName": "Fernando Alonso"
      },
      {
        "driverId": "stroll",
        "displayName": "Lance Stroll"
      },
      {
        "driverId": "gasly",
        "displayName": "Pierre Gasly"
      },
      {
        "driverId": "colapinto",
        "displayName": "Franco Colapinto"
      },
      {
        "driverId": "albon",
        "displayName": "Alexander Albon"
      },
      {
        "driverId": "sainz",
        "displayName": "Carlos Sainz"
      },
      {
        "driverId": "lawson",
        "displayName": "Liam Lawson"
      },
      {
        "driverId": "arvid_lindblad",
        "displayName": "Arvid Lindblad"
      },
      {
        "driverId": "hulkenberg",
        "displayName": "Nico Hulkenberg"
      },
      {
        "driverId": "bortoleto",
        "displayName": "Gabriel Bortoleto"
      },
      {
        "driverId": "ocon",
        "displayName": "Esteban Ocon"
      },
      {
        "driverId": "bearman",
        "displayName": "Oliver Bearman"
      },
      {
        "driverId": "perez",
        "displayName": "Sergio Perez"
      },
      {
        "driverId": "bottas",
        "displayName": "Valtteri Bottas"
      },
      {
        "driverId": "hirakawa",
        "displayName": "Ryo Hirakawa"
      }
    ],
    "constructors": [
      {
        "id": "rb",
        "name": "Racing Bulls"
      },
      {
        "id": "haas",
        "name": "Haas"
      },
      {
        "id": "mclaren",
        "name": "McLaren"
      },
      {
        "id": "ferrari",
        "name": "Ferrari"
      },
      {
        "id": "red_bull",
        "name": "Red Bull"
      },
      {
        "id": "mercedes",
        "name": "Mercedes"
      },
      {
        "id": "aston_martin",
        "name": "Aston Martin"
      },
      {
        "id": "alpine",
        "name": "Alpine"
      },
      {
        "id": "williams",
        "name": "Williams"
      },
      {
        "id": "audi",
        "name": "Audi"
      },
      {
        "id": "cadillac",
        "name": "Cadillac"
      }
    ],
    "weekends": [
      {
        "id": "1",
        "label": "Australian GP (Round 1)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP1",
            "label": "Australian GP @ Albert Park",
            "type": "GP",
            "dateTimeText": "Saturday 3/7 @ 11:00 PM"
          }
        ]
      },
      {
        "id": "2",
        "label": "China Sprint + GP (Round 2)",
        "pickLockText": "Two-stage lock: Sprint after Sprint Qualifying, GP after Qualifying",
        "events": [
          {
            "id": "SP1",
            "label": "Chinese Sprint @ Shanghai Int’l",
            "type": "SP",
            "dateTimeText": "Friday 3/13 @ 11:00 PM"
          },
          {
            "id": "GP2",
            "label": "Chinese GP @ Shanghai Int’l",
            "type": "GP",
            "dateTimeText": "Sunday 3/15 @ 3:00 AM"
          }
        ]
      },
      {
        "id": "3",
        "label": "Japanese GP (Round 3)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP3",
            "label": "Japanese GP @ Suzuka",
            "type": "GP",
            "dateTimeText": "Sunday 3/29 @ 1:00 AM"
          }
        ]
      },
      {
        "id": "4",
        "label": "Miami Sprint + GP (Round 4)",
        "pickLockText": "Two-stage lock: Sprint after Sprint Qualifying, GP after Qualifying",
        "events": [
          {
            "id": "SP2",
            "label": "Miami Sprint @ Miami Int’l Autodrome",
            "type": "SP",
            "dateTimeText": "Saturday 5/2 @ 12:00 PM"
          },
          {
            "id": "GP4",
            "label": "Miami GP @ Miami Int’l Autodrome",
            "type": "GP",
            "dateTimeText": "Sunday 5/3 @ 4:00 PM"
          }
        ]
      },
      {
        "id": "5",
        "label": "Canadian Sprint + GP (Round 5)",
        "pickLockText": "Two-stage lock: Sprint after Sprint Qualifying, GP after Qualifying",
        "events": [
          {
            "id": "SP3",
            "label": "Canadian Sprint @ Circuit Gilles Villeneuve",
            "type": "SP",
            "dateTimeText": "Saturday 5/23 @ 12:00 PM"
          },
          {
            "id": "GP5",
            "label": "Canadian GP @ Circuit Gilles Villeneuve",
            "type": "GP",
            "dateTimeText": "Sunday 5/24 @ 4:00 PM"
          }
        ]
      },
      {
        "id": "6",
        "label": "Monaco GP (Round 6)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP6",
            "label": "Monaco GP @ Circuit de Monaco",
            "type": "GP",
            "dateTimeText": "Sunday 6/7 @ 9:00 AM"
          }
        ]
      },
      {
        "id": "7",
        "label": "Barcelona GP (Round 7)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP7",
            "label": "Barcelona GP @ Circuit de Barcelona-Catalunya",
            "type": "GP",
            "dateTimeText": "Sunday 6/14 @ 9:00 AM"
          }
        ]
      },
      {
        "id": "8",
        "label": "Austrian GP (Round 8)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP8",
            "label": "Austrian GP @ Red Bull Ring",
            "type": "GP",
            "dateTimeText": "Sunday 6/28 @ 9:00 AM"
          }
        ]
      },
      {
        "id": "9",
        "label": "British Sprint + GP (Round 9)",
        "pickLockText": "Two-stage lock: Sprint after Sprint Qualifying, GP after Qualifying",
        "events": [
          {
            "id": "SP4",
            "label": "British Sprint @ Silverstone",
            "type": "SP",
            "dateTimeText": "Saturday 7/4 @ 7:00 AM"
          },
          {
            "id": "GP9",
            "label": "British GP @ Silverstone",
            "type": "GP",
            "dateTimeText": "Sunday 7/5 @ 10:00 AM"
          }
        ]
      },
      {
        "id": "10",
        "label": "Belgian GP (Round 10)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP10",
            "label": "Belgian GP @ Spa-Francorchamps",
            "type": "GP",
            "dateTimeText": "Sunday 7/19 @ 9:00 AM"
          }
        ]
      },
      {
        "id": "11",
        "label": "Hungarian GP (Round 11)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP11",
            "label": "Hungarian GP @ Hungaroring",
            "type": "GP",
            "dateTimeText": "Sunday 7/26 @ 9:00 AM"
          }
        ]
      },
      {
        "id": "12",
        "label": "Dutch Sprint + GP (Round 12)",
        "pickLockText": "Two-stage lock: Sprint after Sprint Qualifying, GP after Qualifying",
        "events": [
          {
            "id": "SP5",
            "label": "Dutch Sprint @ Circuit Zandvoort",
            "type": "SP",
            "dateTimeText": "Saturday 8/22 @ 6:00 AM"
          },
          {
            "id": "GP12",
            "label": "Dutch GP @ Circuit Zandvoort",
            "type": "GP",
            "dateTimeText": "Sunday 8/23 @ 9:00 AM"
          }
        ]
      },
      {
        "id": "13",
        "label": "Italian GP (Round 13)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP13",
            "label": "Italian GP @ Autodromo Nazionale Monza",
            "type": "GP",
            "dateTimeText": "Sunday 9/6 @ 9:00 AM"
          }
        ]
      },
      {
        "id": "14",
        "label": "Spanish GP (Round 14)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP14",
            "label": "Spanish GP @ Madring Street Circuit",
            "type": "GP",
            "dateTimeText": "Sunday 9/13 @ 9:00 AM"
          }
        ]
      },
      {
        "id": "15",
        "label": "Azerbaijan GP (Round 15)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP15",
            "label": "Azerbaijan GP @ Baku City Circuit",
            "type": "GP",
            "dateTimeText": "Saturday 9/26 @ 7:00 AM"
          }
        ]
      },
      {
        "id": "16",
        "label": "Bahrain Grand Prix (Round 16)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP16",
            "label": "Bahrain GP @ Sepang Circuit (Malaysia)",
            "type": "GP",
            "dateTimeText": "Sunday 10/4 @ 11:00 AM"
          }
        ]
      },
      {
        "id": "17",
        "label": "Singapore Sprint + GP (Round 17)",
        "pickLockText": "Two-stage lock: Sprint after Sprint Qualifying, GP after Qualifying",
        "events": [
          {
            "id": "SP6",
            "label": "Singapore Sprint @ Marina Bay Street Circuit",
            "type": "SP",
            "dateTimeText": "Saturday 10/10 @ 5:00 AM"
          },
          {
            "id": "GP17",
            "label": "Singapore GP @ Marina Bay Street Circuit",
            "type": "GP",
            "dateTimeText": "Sunday 10/11 @ 8:00 AM"
          }
        ]
      },
      {
        "id": "18",
        "label": "United States GP (Round 18)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP18",
            "label": "United States GP @ Circuit of the Americas",
            "type": "GP",
            "dateTimeText": "Sunday 10/25 @ 4:00 PM"
          }
        ]
      },
      {
        "id": "19",
        "label": "Mexico GP (Round 19)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP19",
            "label": "Mexico GP @ Autódromo Hermanos Rodríguez",
            "type": "GP",
            "dateTimeText": "Sunday 11/1 @ 3:00 PM"
          }
        ]
      },
      {
        "id": "20",
        "label": "Brazilian GP (Round 20)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP20",
            "label": "Brazilian GP @ Interlagos",
            "type": "GP",
            "dateTimeText": "Sunday 11/8 @ 12:00 PM"
          }
        ]
      },
      {
        "id": "21",
        "label": "Las Vegas GP (Round 21)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP21",
            "label": "Las Vegas GP @ Las Vegas Street Circuit",
            "type": "GP",
            "dateTimeText": "Saturday 11/21 @ 11:00 PM"
          }
        ]
      },
      {
        "id": "22",
        "label": "Qatar GP (Round 22)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP22",
            "label": "Qatar GP @ Lusail Int’l Circuit",
            "type": "GP",
            "dateTimeText": "Sunday 11/29 @ 11:00 AM"
          }
        ]
      },
      {
        "id": "23",
        "label": "Abu Dhabi GP (Round 23)",
        "pickLockText": "Lock GP pick after Qualifying",
        "events": [
          {
            "id": "GP23",
            "label": "Abu Dhabi GP @ Yas Marina Circuit",
            "type": "GP",
            "dateTimeText": "Sunday 12/6 @ 8:00 AM"
          }
        ]
      }
    ],
    "assignments": {
      "GP1": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "SP1": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP2": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP3": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "SP2": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP4": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "SP3": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP5": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP6": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP7": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP8": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "SP4": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP9": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP10": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP11": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "SP5": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "red_bull",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac",
        "tsunoda": "rb"
      },
      "GP12": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "red_bull",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac",
        "tsunoda": "rb"
      },
      "GP13": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "red_bull",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac",
        "tsunoda": "rb"
      },
      "GP14": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "red_bull",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac",
        "tsunoda": "rb"
      },
      "GP15": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP16": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "SP6": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP17": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP18": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "ocon": "haas",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac"
      },
      "GP19": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac",
        "hirakawa": "haas"
      },
      "GP20": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac",
        "camara": "haas"
      },
      "GP21": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac",
        "camara": "haas"
      },
      "GP22": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac",
        "camara": "haas"
      },
      "GP23": {
        "norris": "mclaren",
        "piastri": "mclaren",
        "leclerc": "ferrari",
        "hamilton": "ferrari",
        "max_verstappen": "red_bull",
        "hadjar": "red_bull",
        "russell": "mercedes",
        "antonelli": "mercedes",
        "alonso": "aston_martin",
        "stroll": "aston_martin",
        "gasly": "alpine",
        "colapinto": "alpine",
        "albon": "williams",
        "sainz": "williams",
        "lawson": "rb",
        "arvid_lindblad": "rb",
        "hulkenberg": "audi",
        "bortoleto": "audi",
        "bearman": "haas",
        "perez": "cadillac",
        "bottas": "cadillac",
        "camara": "haas"
      }
    }
  },
  "2027": {
    "drivers": [],
    "constructors": [],
    "weekends": [],
    "assignments": {}
  }
};
return {teamColors, jolpica_DRIVER_ID_ALIASES, SEASONS};
})();
