# Módulos 11 - 13: Examen de direccionamiento IP Respuestas
Última actualización: diciembre 15, 2024

Examen de punto de control: Examen de direccionamiento IP Respuestas
--------------------------------------------------------------------

### Módulos 11 – 13 del currículo CCNA1 – Introducción a las Redes v7.0 (ITN) Español

**1\. Una la subred con una dirección de host que debería estar incluida dentro de la subred. (No se utilizan todas las opciones).**  
![](https://examenredes.com/wp-content/uploads/2021/08/Examen-de-direccionamiento-IP-1.jpg)  

**Explicación:** La subred 192.168.1.32/27 tendrá un rango de hosts válidos de 192.168.1.33 a 192.168.1.62 con la dirección de broadcast 192.168.1.63.  
La subred 192.168.1.64/27 tendrá un rango de hosts válidos de 192.168.1.65 a 192.168.1.94 con la dirección de broadcast 192.168.1.95.  
La subred 192.168.1.96/27 tendrá un rango de hosts válidos de 192.168.1.97 a 192.168.1.126 con la dirección de broadcast 192.168.1.127.

**2\. Un administrador desea crear cuatro subredes a partir de la dirección de red 192.168.1.0/24. ¿Cuál es la dirección de red y la máscara de subred de la segunda subred utilizable?**  
Subred 192.168.1.32  
Máscara de subred 255.255.255.240

Subred 192.168.1.8  
Máscara de subred 255.255.255.224

Subred 192.168.1.128  
Máscara de subred 255.255.255.192

Subred 192.168.1.64  
Máscara de subred 255.255.255.192

Subred 192.168.1.64  
Máscara de subred 255.255.255.240  

**Explicación:** La cantidad de bits que se toman prestados sería dos, lo que da un total de 4 subredes utilizables:  
192.168.1.0  
192.168.1.64  
192.168.1.128  
192.168.1.192  
Dado que se toman prestados 2 bits, la nueva máscara de subred sería /26 o 255.255.255.192.

**3\. ¿Cuántas direcciones de host se encuentran disponibles en la red 192.168.10.128/26?**

*   30
*   32
*   60
*   62
*   64

**Explicación:** Un prefijo /26 ofrece 6 bits de host, lo que proporciona un total de 64 direcciones, dado que 2^6 = 64. Al restar las direcciones de red y de broadcast, quedan 62 direcciones de host utilizables.

**4\. Existen tres métodos que permiten que IPv6 e IPv4 coexistan. Una cada método con su descripción. (No se utilizan todas las opciones.)**

![Módulos 11 - 13 Examen de direccionamiento IP Respuestas 33](https://examenredes.com/wp-content/uploads/2021/08/2021-08-22_235536.jpg)

Módulos 11 – 13 Examen de direccionamiento IP Respuestas 33

**Explicación:** El término «dual-stack» se usa para referirse al método que permite que los dos tipos de paquetes coexistan en una única red. La tunelización permite que los paquetes IPv6 se transporten dentro de los paquetes IPv4. Un paquete IP también puede convertirse de la versión 6 a la 4 y viceversa. El protocolo DHCP se usa para asignar los parámetros de red a los hosts en una red IP.

**5\. ¿Cuántas direcciones de host están disponibles en la red 172.16.128.0 con la máscara de subred 255.255.252.0?**

*   510
*   512
*   1022
*   1024
*   2046
*   2048

**Explicación:** Una máscara 255.255.252.0 equivale a un prefijo /22. Un prefijo de /22 proporciona 22 bits para la porción de red y deja 10 bits para la porción de host. Los 10 bits de la porción de host proporcionan 1022 direcciones IP utilizables (2^10 – 2 = 1022).

**6\. Haga coincidir cada dirección IPv4 con la categoría de dirección adecuada. (No se utilizan todas las opciones).**  
![](https://examenredes.com/wp-content/uploads/2021/08/2021-08-22_232132.jpg)  

**Explicación:** Para determinar si una dirección IPv4 determinada es una dirección de red, host o broadcast, primero determine el espacio de direcciones basado en la máscara de subred. Convierta la dirección y la máscara en valores binarios y, a continuación, realice la función AnDing para determinar la dirección de red. Para calcular el del espacio de direcciones, utilice el número de bits de host en la máscara de subred como un exponente de 2. El número de direcciones de host válidas en el espacio es ese número menos 2. La dirección de red tendrá todos los ceros en la parte del host, y la dirección de broadcast tendrá todos en uno. Por ejemplo, 10.0.50.10/30 produce una dirección IP de red de 10.0.50.8 cuando la máscara se indica con la dirección dada. Debido a que sólo hay 2 bits de host en la máscara, sólo hay 2 direcciones de host válidas (4-2). 10.0.50.10 es una de las dos direcciones IP de host válidas.

**7\. ¿Cuáles son los tres bloques de direcciones definidos por la RFC 1918 para el uso en redes privadas? Elija tres opciones.**

*   239.0.0.0/8
*   192.168.0.0/16
*   169.254.0.0/16
*   10.0.0.0/8
*   100.64.0.0/14
*   172.16.0.0/12

**Explicación:** En la RFC 1918, “Address Allocation for Private Internets (Asignación de direcciones para redes privadas)”, se definen los tres bloques de direcciones IPv4 para redes privadas que no deben ser enrutables en la Internet pública.  
10.0.0.0/8  
172.16.0.0/12  
192.168.0.0/16

**8\. El administrador de un sitio debe hacer que una red específica del sitio debe admitir 126 hosts. ¿Cuál de las siguientes máscaras de subred tiene la cantidad de bits de host requerida?**

*   255.255.255.224
*   255.255.255.240
*   255.255.255.0
*   255.255.255.128

**Explicación:** La máscara de subred 255.255.255.0 tiene 8 bits de host. La máscara 255.255.255.128 da como resultado 7 bits de host. La máscara 255.255.255.224 tiene 5 bits de host. Por último, 255.255.255.240 representa 4 bits de host.

**9\. Consulte la ilustración. Considerando las direcciones ya utilizadas y la indicación de mantenerse dentro del rango de red 10.16.10.0/24, ¿cuál de las siguientes direcciones de subred se podría asignar a la red que tiene 25 hosts?**

![](https://examenredes.com/wp-content/uploads/2021/08/i280251n1v1.jpg)

ITN (Versión 7.00) – Examen de direccionamiento IP

*   10.16.10.128/28
*   10.16.10.240/28
*   10.16.10.224/26
*   10.16.10.160/26
*   10.16.10.64/27
*   10.16.10.240/27

**Explicación:** Las direcciones de 10.16.10.0 a 10.16.10.63 se toman para la red que se encuentra más a la izquierda. La red central utiliza las direcciones de 10.16.10.192 a 10.16.10.207. El espacio de direcciones de 208 a 255 presupone la máscara /28, que no otorga suficientes bits de host como para admitir 25 direcciones de host. Los intervalos de direcciones disponibles incluyen las direcciones 10.16.10.64/26 y 10.16.10.128/26. Para admitir 25 hosts, se necesitan 5 bits de host, por lo que se requiere la máscara /27. Se podrían crear cuatro subredes /27 a partir de las direcciones disponibles entre 10.16.10.64 y 10.16.10.191:  
10.16.10.64/27  
10.16.10.96/27  
10.16.10.128/27  
10.16.10.160/27

**10\. ¿Cuál es la cantidad de direcciones IP de host disponibles en una red que tiene la máscara /26?**

*   62
*   16
*   254
*   32
*   256
*   64

**Explicación:** La máscara /26 equivale a /255.255.255.192. La máscara deja libres 6 bits de host. Con 6 bits de host, hay 64 direcciones IP disponibles. Una dirección representa el número de subred, y otra representa la dirección de difusión, por lo que se pueden utilizar 62 direcciones para asignar a los dispositivos de red.

**11\. ¿Qué rango de prefijos de direcciones se reserva para las direcciones IPv4 de multidifusión?**

*   240.0.0.0 – 254.255.255.255
*   169.254.0.0 – 169.254.255.255
*   127.0.0.0 – 127.255.255.255
*   224.0.0.0 – 239.255.255.255

**Explicación:** Las direcciones IPv4 de multidifusión usan el rango de direcciones clase D reservado a 224.0.0.0 a 239.255.255.255.

**12\. Un mensaje se envía a todos los hosts en una red remota. ¿Qué tipo de mensaje es?**

*   Unicast
*   Multicast
*   Broadcast limitado
*   Broadcast dirigido

**Explicación:** Un broadcast dirigido es un mensaje que se envía a todos los hosts de una red específica. Es útil para enviar un broadcast a todos los hosts de una red no local. Un mensaje multicast es un mensaje que se envía a un grupo seleccionado de hosts que forman parte de un grupo multicast suscrito. El broadcast limitado se utiliza para comunicaciones que se limitan a los hosts de la red local. Un mensaje unicast es un mensaje que se envía de un host a otro.

**13\. ¿Qué dirección es una dirección unicast local de enlace IPv6 válida?**

*   FD80::1:1234
*   FE0A::100:7788:998F
*   FEC 8:1::FFFF
*   FE80::1:4545:6578:ABC1
*   FC90:5678:4251:FFFF

**Explicación:** Las LLAS IPv6 están en el rango fe80::/10. /10 indica que los primeros 10 bits son 1111 1110 10xx xxxx. El primer hexteto tiene un rango de 1111 1110 1000 0000 (fe80) to 1111 1110 1011 1111 (febf).

**14\. ¿Cuál de estas direcciones es la abreviatura más corta para la dirección IP: 3FFE:1044:0000:0000:00AB:0000:0000:0057?**

*   3FFE:1044:0:0:00AB::0057
*   3FFE:1044::00AB::0057
*   3FFE:1044:0000:0000:00AB::57
*   3FFE:1044:0000:0000:00AB::0057
*   3FFE:1044::AB::57
*   3FFE:1044:00:AB::57

**Explicación:** Las reglas para reducir la notación de direcciones IPv6 son:  
1\. Omita cualquier 0 (ceros) a la izquierda en cualquier hexteto.  
2\. Los dos puntos dobles (::) pueden reemplazar cualquier cadena única y contigua de uno o más segmentos de 16 bits (hextetos) que estén compuestas solo por ceros.  
3\. Los dos puntos dobles :: solo se pueden usar una vez en una dirección.

**15\. ¿Qué tipo de dirección IPv6 es FE80::1?**

*   Unidifusión global
*   Link-local
*   Multidifusión
*   Bucle invertido

**Explicación:** Las direcciones IPv6 link-local comienzan con FE80::/10, que corresponde a cualquier dirección desde FE80:: hasta FEBF::. Las direcciones link-local se utilizan de manera extensiva en IPv6 y permiten que los dispositivos conectados directamente se comuniquen entre sí en el enlace que comparten.

**16\. Consulte la ilustración. Una empresa implementa un esquema de direccionamiento IPv6 para su red. En el documento de diseño de la empresa, se indica que la porción de subred de las direcciones IPv6 se utiliza para el nuevo diseño de red jerárquico. En él, la subsección de sitio representa los diferentes sitios geográficos de la empresa, la subsección de subsitio representa los diferentes campus de cada sitio, y la subsección de subred indica cada segmento de la red separado por routers. Con este esquema, ¿cuál es la cantidad máxima de subredes que se obtiene por subsitio ?**

![Módulos 11 - 13 Examen de direccionamiento IP Respuestas 23](https://examenredes.com/wp-content/uploads/2021/08/2021-08-22_234255.jpg)

Módulos 11 – 13 Examen de direccionamiento IP Respuestas 23

*   256
*   0
*   16
*   4

**Explicación:** Debido a que se utiliza solamente un carácter hexadecimal para representar la subred, ese carácter puede representar 16 valores diferentes, que van de 0 a F.

**17\. ¿Qué se utiliza en el proceso EUI-64 para crear una ID de interfaz IPv6 en una interfaz habilitada IPv6?**

*   Una dirección IPv4 configurada en la interfaz
*   La dirección MAC de la interfaz habilitada IPv6
*   Una dirección IPv6 proporcionada por un servidor DHCPv6
*   Una dirección hexadecimal de 64 bits aleatoriamente generada

**Explicación:** El proceso EUI-64 utiliza la dirección MAC de una interfaz para crear una ID de interfaz (IID). Dado que la dirección MAC solo tiene 48 bits de longitud, deben agregarse 16 bits adicionales (FF:FE) a la dirección MAC para crear la ID de interfaz de 64 bits completa.

**18\. ¿Cuál es el prefijo de la dirección de host 2001:DB8:BC15:A:12AB::1/64?**

*   2001:DB8:BC15
*   2001:DB8:BC15:A
*   2001:DB8:BC15:A:1
*   2001:DB8:BC15:A:12

**Explicación:** La porción de red, o prefijo, de una dirección IPv6 se identifica por medio de la longitud de prefijo. La longitud de prefijo /64 indica que los primeros 64 bits de la dirección IPv6 corresponden a la porción de red. Por lo tanto, el prefijo es 2001:DB8:BC15:A.

**19\. Una la dirección IPv6 con el tipo de dirección IPv6. (No se utilizan todas las opciones.)**

![Módulos 11 - 13 Examen de direccionamiento IP Respuestas 27](https://examenredes.com/wp-content/uploads/2021/08/2021-08-22_234848.jpg)

Módulos 11 – 13 Examen de direccionamiento IP Respuestas 27

**Explicación:** FF02::1:FFAE:F85F es una dirección de multidifusión de nodo solicitado.  
2001:DB8::BAF:3F57:FE94 es una dirección de unidifusión global.  
FF02::1 es una dirección de multidifusión de todos los nodos. Todos los hosts IPv6 en el enlace local reciben los paquetes enviados a esta dirección  
::1 es la dirección IPv6 de bucle invertido.  
No se proporcionan ejemplos de direcciones link-local o locales únicas.

**20\. ¿Qué prefijo IPv6 se reserva para la comunicación entre dispositivos en el mismo enlace?**

*   FDFF::/7
*   2001::/32
*   FC00::/7
*   FE80::/10

**Explicación:** Las direcciones de unidifusión locales de enlace IPv6 se encuentran en el rango de prefijos FE80::/10 y no son enrutables. Se usan solo para las comunicaciones entre dispositivos en el mismo enlace.

**21\. ¿Qué tipo de dirección IPv6 hace referencia a cualquier dirección de unidifusión asignada a varios hosts?**

*   anycast
*   Local única
*   Unidifusión global
*   link-local

**Explicación:** Las especificaciones IPv6 incluyen direcciones anycast. Una dirección anycast es una dirección IPv6 de unidifusión que se asigna a varios dispositivos.

**22\. ¿Cuáles de los siguientes son dos tipos de direcciones IPv6 unicast? (Elija dos).**

*   Anycast
*   Multicast
*   Link-local
*   Loopback
*   Broadcast

**Explicación:** Multicast, anycast y unicast son tipos de direcciones IPv6. No hay una dirección de broadcast en IPv6. Loopback y link-local son tipos específicos de direcciones unicast.

**23\. ¿Qué servicio proporciona direccionamiento IPv6 dinámicas globales a las terminales sin utilizar un servidor que registre las direcciones IPv6 disponibles?**

*   DHCPv6 sin información de estado
*   Direccionamiento IPv6 estático
*   SLAAC
*   DHCPv6 con información de estado

**Explicación:** Mediante la configuración automática de dirección independiente del estado (SLAAC), una PC puede enviar una solicitud a un router y recibir la longitud del prefijo de la red. A partir de esta información, la PC puede generar su propia dirección IPv6 de unidifusión global.

**24\. Un técnico utiliza el comando ping 127.0.0.1 . ¿Qué está probando el técnico?**

*   La conectividad entre dos PC en la misma red
*   La conectividad entre dos dispositivos Cisco adyacentes
*   La conectividad entre una PC y el gateway predeterminado
*   La conectividad física de una PC determinada y la red
*   El stack de TCP/IP en un host de red

**Explicación:** 127.0.0.1 es la dirección de loopback local de cualquier dispositivo de red TCP/IP. Hacer ping a esta dirección le permite al técnico revisar el stack de protocolos TCP/IP de ese dispositivo específico.

**25\. Consulte la ilustración. Un administrador intenta resolver problemas de conectividad entre la PC1 y la PC2 y, para lograrlo, utiliza el comando tracert en la PC1. Sobre la base del resultado que se muestra, ¿por dónde debería comenzar a resolver el problema el administrador?**

![Módulos 11 - 13 Examen de direccionamiento IP Respuestas 35](https://examenredes.com/wp-content/uploads/2021/08/2021-08-22_235818.jpg)

Módulos 11 – 13 Examen de direccionamiento IP Respuestas 35

*   PC2
*   SW2
*   R2
*   SW1
*   R1

**Explicación:** Tracert se utiliza para rastrear la ruta que toma un paquete. La única respuesta correcta fue la del primer dispositivo en la ruta ubicado en la misma red LAN que el host emisor. El primer dispositivo es el gateway predeterminado del router R1. Por lo tanto, el administrador debe comenzar la resolución de problemas en R1.

**26\. ¿Qué protocolo utiliza el comando traceroute para enviar y recibir solicitudes y respuestas de eco?**

*   TCP
*   SNMP
*   Telnet
*   ICMP

**Explicación:** Traceroute emplea ICMP (⁪protocolo de mensajería de control de Internet) para enviar y recibir mensajes de solicitud de eco y respuesta de eco.

**27\. Una cada descripción con una dirección IP adecuada. (No se utilizan todas las opciones).**

![Módulos 11 - 13 Examen de direccionamiento IP Respuestas 41](https://examenredes.com/wp-content/uploads/2021/08/2021-08-23_000015.jpg)

Módulos 11 – 13 Examen de direccionamiento IP Respuestas 41

**Explicación:** El entorno del OS asigna automáticamente las direcciones link-local y las coloca en el bloque 169.254.0.0/16. Los rangos de direcciones privadas son 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16. Las direcciones TEST-NET pertenecen al rango 192.0.2.0/24. Las direcciones del bloque 240.0.0.0 a 255.255.255.254 se reservan como direcciones experimentales. Las direcciones de loopback pertenecen al bloque 127.0.0.0/8.

**28\. ¿Cuál de las siguientes es la notación de duración de prefijo para la máscara de subred 255.255.255.224?**

*   /26
*   /28
*   /27
*   /25

**Explicación:** El formato binario para 255.255.255.224 es 11111111.11111111.11111111.11100000. La duración de prefijo es la cantidad de números 1 consecutivos en la máscara de subred. Por lo tanto, la duración de prefijo es /27.

**29\. ¿Cuál de las siguientes subredes incluiría la dirección 192.168.1.96 como dirección de host utilizable?**

*   192.168.1.64/29
*   192.168.1.32/28
*   192.168.1.64/26
*   192.168.1.32/27

**Explicación:** Para la subred de 192.168.1.64/26, hay 6 bits para las direcciones de host, por lo que hay 64 direcciones posibles. Sin embargo, la primera y la última subred son las direcciones de red y de broadcast de esta subred. Por lo tanto, el rango de direcciones de host para esta subred va de192.168.1.65 a 192.168.1.126. Las otras subredes no contienen la dirección 192.168.1.96 como dirección de host válida.

**30\. Abra la actividad de PT. Complete las instrucciones de la actividad y luego responda la pregunta.**

![ITN (Versión 7.00) - Examen de direccionamiento IP 44](https://examenredes.com/wp-content/uploads/2021/08/2021-09-10_163912.jpg)

ITN (Versión 7.00) – Examen de direccionamiento IP 44

**¿Cuales son las tres direcciones IPv6 mostradas cuando se ratrea la ruta entre PC1 a PC2? (Escoja tres opciones).**

*   2001:DB8:1:1::1
*   2001:DB8:1:1::A
*   2001:DB8:1:2::2
*   2001:DB8:1:2::1
*   2001:DB8:1:3::1
*   2001:DB8:1:3::2
*   2001:DB8:1:4::1

**Explicación:** Mediante el comando ipv6config en PC2 se muestra la dirección IPv6 de PC2, que es 2001:DB8:1:4::A. La dirección local del enlace IPV6, FE80::260:70FF:FE34:6930, no se utiliza en el seguimiento/rastreo de rutas. Mediante el comando tracert 2001:DB8:1:4::A en PC1 se muestran cuatro direcciones: 2001:DB8:1:1::1, 2001:DB8:1:2::1, 2001:DB8:1:3::2, y 2001:DB8:1:4::A.

**31\. Un host está transmitiendo un multicast. ¿Qué host o hosts lo recibirán?**

*   un grupo de hosts especialmente definido
*   dispositivos de red directamente conectados
*   un host específico
*   el vecino más cercano de la misma red

**32\. ¿Cuál es el formato comprimido de la dirección IPv6 2002:0420:00c4:1008:0025:0190:0000:0990?**

*   2002:42:10:c400::909
*   2002:420:c4:1008:25:190::990
*   2002:4200::25:1090:0:99
*   2002:42::25:1090:0:99

**33\. Un usuario emite un comando ping fe 80:65 ab:dcc1::100 y recibe una respuesta que incluye un código 4 . ¿Qué representa este código?**

*   Protocolo inalcanzable
*   Host fuera de alcance
*   Red inalcanzable
*   Puerto inalcanzable

**34\. ¿Cuántos bits se deben tomar prestados de la porción de host de una dirección para admitir un router con cinco redes conectadas?**

*   Dos
*   Cuatro
*   Cinco
*   Tres

**Explicación:** Cada red que se conecta directamente a la interfaz de un router requiere su propia subred. La fórmula 2 n , en la que “n” es el número de bits que se toman prestados, se utiliza para calcular la cantidad de subredes disponibles cuando se toma prestado un número específico de bits.

**35\. Observe la ilustración. Haga coincidir la red con la dirección IP y el prefijo correctos que satisfagan los requisitos de direccionamiento de host utilizables para cada red.**

![Módulos 11 – 13: Examen de direccionamiento IP Respuestas 15](https://examenredes.com/wp-content/uploads/2021/08/2021-09-10_165005.jpg)

Módulos 11 – 13: Examen de direccionamiento IP Respuestas 13

![Módulos 11 – 13: Examen de direccionamiento IP Respuestas 13-2](https://examenredes.com/wp-content/uploads/2021/08/2021-09-10_165141.jpg)

Módulos 11 – 13: Examen de direccionamiento IP Respuestas 13-2

**Explicación:** La red A necesita usar 192.168.0.128 /25, que produce 128 direcciones de host.  
La red B necesita usar 192.168.0.0 /26, que genera 64 direcciones de host.  
La red C necesita usar 192.168.0.96 /27, que produce 32 direcciones de host.  
La red D necesita usar 192.168.0.80/30, que produce 4 direcciones de host.

**36\. ¿Qué tres direcciones son direcciones públicas válidas? (Escoja tres opciones).**

*   10.15.250.5
*   198.133.219.17
*   172.31.1.25
*   128.107.12.117
*   192.168.1.245
*   64.104.78.227

**Explicación:** Los rangos de direcciones IPv4 privadas son los siguientes:  
10.0.0.0 – 10.255.255.255  
172.16.0.0 – 172.31.255.255  
192.168.0.0 – 192.168.255.255

**37\. Una compañía tiene la dirección de red 192.168.1.64 con la máscara de subred 255.255.255.192. La compañía desea crear dos subredes que contengan 10 hosts y 18 hosts, respectivamente. ¿Cuáles son las dos redes con las que se lograría eso? (Elija dos).**

*   192.168.1.64/27
*   192.168.1.96/28
*   192.168.1.16/28
*   192.168.1.192/28
*   192.168.1.128/27

**Explicación:** La subred 192.168.1.64 /27 tiene 5 bits asignados a direcciones de host, por lo que admite 32 direcciones, pero solo 30 direcciones IP de host válidas. La subred 192.168.1.96/28 tiene 4 bits para direcciones de host y admite 16 direcciones, pero solo 14 direcciones IP de host válidas.

**38\. Un administrador de red recibió el prefijo IPv6 2001:DB8::/48 para realizar la división en subredes. Suponiendo que el administrador no realiza la división en subredes en la porción de ID de interfaz del espacio de direcciones, ¿cuántas subredes puede crear a partir del prefijo /48?**

*   4096
*   65 536
*   256
*   16

**Explicación:** Con un prefijo de red de 48, habrá 16 bits disponibles para la división en subredes, ya que la ID de interfaz comienza en el bit 64. Un total de 16 bits tiene como resultado 65 536 subredes.

**39\. Dado el prefijo de dirección IPv6 2001:db8::/48, ¿cuál es la última subred que se crea si se cambia el prefijo de subred a /52?**

*   2001:db8:0:8000::/52
*   2001:db8:0:f000::/52
*   2001:db8:0:f::/52
*   2001:db8:0:f00::/52

**Explicación:** El prefijo 2001:db8::/48 tiene 48 bits de red. Si establecemos subredes en una /52, moveremos los cuatro bits del límite de red hacia la derecha y crearemos 16 subredes. La primera subred es 2001:db8::/52; la última subred es 2001:db8:0:f000::/52.

**40\. Un dispositivo con IPv6 habilitado envía un paquete de datos con la dirección de destino FF02::1. ¿Cuál es el destino de este paquete?**

*   Todos los dispositivos con IPv6 habilitado en el enlace local o en la red
*   El único dispositivo IPv6 en el enlace que se configuró únicamente con esta dirección
*   Solo los routers configurados con IPv6
*   Solo los servidores DHCP IPv6

**Explicación:** Esta dirección es una de las direcciones IPv6 de multidifusión asignadas. Los paquetes dirigidos a FF02::1 son para todos los dispositivos IPv6 con habilitado en el enlace o la red. Los paquetes dirigidos a FF02::2 son para todos los routers IPv6 que existan en la red.

**41\. ¿Qué protocolo admite la configuración automática de dirección sin estado (SLAAC) para permitir la asignación dinámica de direcciones IPv6 a un host?**

*   UDP
*   ICMPv6
*   DHCPv6
*   ARPv6

**Explicación:** SLAAC usa mensajes ICMPv6 al asignar una dirección IPv6 a un host de forma dinámica. DHCPv6 es un método alternativo para asignar direcciones IPv6 a un host. ARPv6 no existe. El protocolo de descubrimiento de vecinos (NDP) proporciona funcionalidad de ARP para las redes IPv6. UDP es el protocolo de la capa de transporte que usa DHCPv6.

**42\. ¿Qué mensaje ICMPv6 se envía cuando el campo de límite de saltos IPv6 de un paquete se reduce a cero y el paquete no se puede reenviar?**

*   Red inalcanzable
*   Tiempo excedido
*   Puerto inalcanzable
*   Protocolo inalcanzable

**Explicación:** ICMPv6 utiliza el campo de límite de saltos en el encabezado del paquete IPv6 para determinar si el paquete ha caducado. Si el campo límite de salto ha alcanzado cero, un router enviará un mensaje de tiempo excedido hacia el origen indicando que el router no puede reenviar el paquete.

**43\. ¿Cuál es el formato comprimido de la dirección IPv6 2001:0db8:0000:0000:0000:a0b0:0008:0001?**

*   2001:db8:1::ab8:0:1
*   2001:db8:0:1::8:1
*   2001:db8::a0b0:8:1
*   2001:db8::ab8:1:0:1000

**44\. Consulte la ilustración. Un administrador debe enviar un mensaje a todos los integrantes de la red del router A. ¿Cuál de las siguientes es la dirección de difusión para la red 172.16.16.0/22?**

![Introduction to Networks (Versión 7.00) - Examen de direccionamiento IP P8](https://examenredes.com/wp-content/uploads/2021/08/8-2021-09-28_062336.jpg)

Introduction to Networks (Versión 7.00) – Examen de direccionamiento IP P8

*   172.16.255.255
*   172.16.23.255
*   172.16.19.255
*   172.16.16.255
*   172.16.20.255

**Explicación:** La red 172.16.16.0/22 tiene 22 bits en la porción de red y 10 bits en la porción de host. La conversión de la dirección de red al sistema binario da como resultado la máscara de subred 255.255.252.0. El intervalo de direcciones en esta red termina con la última dirección disponible antes de 172.16.20.0. Las direcciones de host válidas para esta red van de 172.16.16.1 a 172.16.19.254, por lo que la dirección de difusión es 172.16.19.255.

**45\. Una escuela secundaria de Nueva York (escuela A) utiliza tecnología de videoconferencia para establecer interacciones entre los estudiantes y otra escuela secundaria (escuela B) en Rusia. La videoconferencia se realiza entre dos terminales a través de Internet. El administrador de red de la escuela A configura el terminal con la dirección IP 209.165.201.10. El administrador envía una solicitud de dirección IP del terminal en la escuela B, y la respuesta es 192.168.25.10. Ninguna de las dos escuelas usa una VPN. El administrador sabe de inmediato que esta dirección IP no funcionará. ¿Por qué?**

*   Es una dirección IP privada.
*   Existe un conflicto de direcciones IP.
*   Es una dirección link-local.
*   Es una dirección de loopback.

**Explicación:** La dirección IP 192.168.25.10 es una dirección IPv4 privada. Esta dirección no se enrutará por Internet, de modo que la escuela A no será capaz de llegar a la escuela B. Como la dirección es privada, puede utilizarse libremente en una red interna. En tanto no se asigne la misma dirección IP privada a dos dispositivos en una red interna, no habrá conflicto de IP. Los dispositivos a los que se les asigna una dirección IP privada deben utilizar NAT para comunicarse a través de Internet.

**46\. Un host está transmitiendo un broadcast. ¿Qué host o hosts lo recibirán?**

*   un host específico
*   el vecino más cercano de la misma red
*   todos los hosts de la misma subred
*   dispositivos de red directamente conectados

**Explicación:** Se entrega un broadcast a cada host que tenga una dirección IP dentro de la misma red.

**47\. Un usuario emite un comando ping 10.10.14.67 y recibe una respuesta que incluye un código 0 . ¿Qué representa este código?**

*   Host fuera de alcance
*   Red inalcanzable
*   Protocolo inalcanzable
*   Puerto inalcanzable

**48\. ¿Cuál es el formato comprimido de la dirección IPv6 fe80:0000:0000:0000:0220:0b3f:f0e0:0029?**

*   fe80:9ea0::2020:0:bf:e0:9290
*   fe80:9ea:0:2200::fe0:290
*   fe80:9ea0::2020::bf:e0:9290
*   fe80::220:b3f:f0e0:29

**49\. ¿Cuál es el propósito de los mensajes de ICMP?**

*   Asegurar el envío de un paquete IP.
*   Proporcionar comentarios acerca de las transmisiones de paquetes IP.
*   Informar a los routers sobre cambios en la topología de la red.
*   Controlar el proceso de resolución de nombre de dominio a dirección IP

**Explicación:** El propósito de los mensajes de ICMP es proporcionar comentarios sobre los problemas relacionados con el procesamiento de paquetes IP.

**50\. ¿Cuál es el formato comprimido de la dirección IPv6 fe80:09ea:0000:2200:0000:0000:0fe0:0290?**

*   fe80:9:20::b000:290
*   fe80:9ea0::2020:0:bf:e0:9290
*   fe80:9ea:0:2200::fe0:290
*   fe80:9ea0::2020::bf:e0:9290

**51\. Un host está transmitiendo un unicast. ¿Qué host o hosts lo recibirán?**

*   un grupo de hosts especialmente definido
*   todos los hosts en Internet
*   un host específico
*   el vecino más cercano de la misma red

**52\. Un usuario ejecuta un traceroute a través de IPv6. ¿En qué momento dejaría de reenviar el paquete un router que se encuentra en la ruta hacia el dispositivo de destino?**

*   Cuando el host responde con un mensaje de respuesta de eco ICMP
*   cuando el valor del campo Límite de saltos alcanza cero
*   cuando el valor del campo Límite de saltos alcanza 255
*   Cuando el router recibe un mensaje de ICMP de tiempo excedido

**Explicación:** Cuando se realiza un traceroute, el valor del campo Límite de saltos de un paquete IPv6 determina cuántos saltos entre routers puede dar el paquete. Una vez que el campo Límite de saltos alcanza un valor de cero, ya no se puede reenviar y el router receptor descartará el paquete.

**53\. Un usuario emite un comando ping fe 80:65 ab:dcc1::100 y recibe una respuesta que incluye un código 3 . ¿Qué representa este código?**

*   No se puede alcanzar la dirección
*   más allá del alcance de la dirección de origen
*   comunicación con el destino prohibido administrativamente
*   no hay ruta para el destino.

**54\. ¿Cuál es el formato comprimido de la dirección IPv6 2002:0042:0010:c400:0000:0000:0000:0909?**

*   2002:4200::25:1090:0:99
*   2002:420:c4:1008:25:190::990
*   2002:42:10:c400::909
*   2002:42::25:1090:0:99

**55\. Un usuario emite un comando ping 2001:db8:face:39::10 y recibe una respuesta que incluye un código 2 . ¿Qué representa este código?**

*   comunicación con el destino prohibido administrativamente
*   no hay ruta para el destino.
*   más allá del alcance de la dirección de origen
*   No se puede alcanzar la dirección

**56\. ¿Cuál es la dirección IP de origen que utiliza un router de forma predeterminada cuando emite el comando traceroute ?**

*   La dirección IP más baja que se configuró en el router
*   Una dirección IP de loopback
*   La dirección IP más alta que se configuró en el router
*   La dirección IP de la interfaz saliente

**Explicación:** Cuando envía un mensaje de solicitud de eco, el router usará la dirección IP de la interfaz de salida como la dirección IP de origen. Este comportamiento predeterminado se puede cambiar si se hace un ping extendido y se especifica una dirección IP de origen específica.

**57\. Un usuario emite un comando ping 192.135.250.103 y recibe una respuesta que incluye un código 1 . ¿Qué representa este código?**

*   Host fuera de alcance
*   Protocolo inalcanzable
*   Red inalcanzable
*   Puerto inalcanzable

**58\. ¿Cuál es el formato comprimido de la dirección IPv6 2001:0db8:0000:0000:0ab8:0001:0000:1000?**

*   2001:db8:0:1::8:1
*   2001:db8:1::ab8:0:1
*   2001:db8::a0b0:8:1
*   2001:db8::ab8:1:0:1000

**59\. A host is transmitting a multicast. ¿Qué host o hosts lo recibirán?**

*   un grupo de hosts especialmente definido
*   todos los hosts en Internet
*   dispositivos de red directamente conectados
*   un host específico

**60\. Un usuario emite un comando ping 2001:db8:face:39::10 y recibe una respuesta que incluye un código 3 . ¿Qué representa este código?**

*   No se puede alcanzar la dirección
*   Protocolo inalcanzable
*   Red inalcanzable
*   Host fuera de alcance

**61\. Un usuario emite un comando ping 2001:db 8:3040:114::88 y recibe una respuesta que incluye un código 4 . ¿Qué representa este código?**

*   Host fuera de alcance
*   Puerto inalcanzable
*   Protocolo inalcanzable
*   Red inalcanzable