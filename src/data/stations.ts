export interface Station {
  id: string;
  code: string;
  name: string;
  country: string;
  label: string;
}

export const STATIONS: Station[] = [
  {
    id: "ams",
    code: "AMS",
    name: "Amsterdam Centraal",
    country: "Netherlands",
    label: "Amsterdam Centraal",
  },
  {
    id: "utr",
    code: "UTR",
    name: "Utrecht Centraal",
    country: "Netherlands",
    label: "Utrecht Centraal",
  },
  {
    id: "rtd",
    code: "RTD",
    name: "Rotterdam Centraal",
    country: "Netherlands",
    label: "Rotterdam Centraal",
  },
  {
    id: "ens",
    code: "ENS",
    name: "Enschede Centraal",
    country: "Netherlands",
    label: "Enschede Centraal",
  },
  {
    id: "hgl",
    code: "HGL",
    name: "Hengelo Centraal",
    country: "Netherlands",
    label: "Hengelo Centraal",
  },
  {
    id: "par",
    code: "PAR",
    name: "Paris Gare du Nord",
    country: "France",
    label: "Paris Gare du Nord",
  },
  {
    id: "itj",
    code: "ITJ",
    name: "Itajaí Centraal",
    country: "Brazil",
    label: "Itajaí Centraal",
  },
  {
    id: "lis",
    code: "LIS",
    name: "Lisbon Centraal",
    country: "Portugal",
    label: "Lisbon Centraal",
  },
  {
    id: "bar",
    code: "BAR",
    name: "Barreiro Centraal",
    country: "Portugal",
    label: "Barreiro Centraal",
  },
];
