import { questions810 } from "./questions810";
import { questions1113 } from "./questions1113";
import { questions1415 } from "./questions1415";

export const modules = [
  {
    id: "8-10",
    title: "Módulos 8-10",
    subtitle: "Comunicación entre redes",
    description:
      "Capa de red, protocolo IP, ARP, routing básico y configuración de dispositivos Cisco.",
    questions: questions810,
    accentColor: "#38bdf8",
  },
  {
    id: "11-13",
    title: "Módulos 11-13",
    subtitle: "Direccionamiento IP",
    description:
      "Subnetting, IPv6, unicast/multicast/broadcast, ICMP, SLAAC y tipos de transmisión.",
    questions: questions1113,
    accentColor: "#34d399",
  },
  {
    id: "14-15",
    title: "Módulos 14-15",
    subtitle: "Comunicaciones de aplicaciones de red",
    description:
      "Capa de transporte, TCP/UDP, puertos y protocolos de aplicación.",
    questions: questions1415,
    accentColor: "#fca5a5",
  },
];
