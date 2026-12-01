window.NETWORKING_2_QUESTIONS_SET2 = [
  {
    "id": "s2_q1",
    "page": 1,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "A network administrator is using the router-on-a-stick method to configure inter-VLAN routing. Switch port Gi1/1 is used to connect to the router. Which command should be entered to prepare this port for the task?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "Switch(config)# interface gigabitethernet 1/1 Switch(config-if)# switchport mode trunk"
    ]
  },
  {
    "id": "s2_q2",
    "page": 2,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. The configuration shows commands entered by a network administrator for inter-VLAN routing. However, host H1 cannot communicate with H2. Which part of the inter-VLAN configuration causes the problem?",
    "options": [
      "CONTROLLER",
      "VLAN configuration",
      "Serial0/0/0",
      "GLBP"
    ],
    "correct_answers": [
      "VLAN configuration"
    ],
    "image": "images/set2_q2_1.png"
  },
  {
    "id": "s2_q3",
    "page": 3,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Inter-VLAN communication between VLAN 10, VLAN 20, and VLAN 30 is not successful. What is the problem?",
    "options": [
      "DTP",
      "The switch interface FastEthernet0/1 is configured as an access interface and should be configured as a trunk\ninterface.",
      "WPA2 and AES",
      "SLAAC"
    ],
    "correct_answers": [
      "The switch interface FastEthernet0/1 is configured as an access interface and should be configured as a trunk\ninterface."
    ],
    "image": "images/set2_q3_1.png"
  },
  {
    "id": "s2_q4",
    "page": 4,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "An employee connects wirelessly to the company network using a cell phone. The employee then configures the cell phone to act as a wireless access point that will allow new employees to connect to the company network. Which type of security threat best describes this situation?",
    "options": [
      "administrative distance",
      "rogue access point",
      "EtherChannel",
      "Dynamic ARP Inspection"
    ],
    "correct_answers": [
      "rogue access point"
    ]
  },
  {
    "id": "s2_q5",
    "page": 5,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which combination of WLAN authentication and encryption is recommended as a best practice for home users?",
    "options": [
      "WPA3 and AES",
      "WPA2 Enterprise",
      "WPA2 Personal",
      "WPA2 and AES"
    ],
    "correct_answers": [
      "WPA2 and AES"
    ]
  },
  {
    "id": "s2_q6",
    "page": 6,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What are the two methods that a wireless NIC can use to discover an AP? (Choose two.)",
    "options": [
      "Serial0/0/0",
      "VLAN configuration",
      "transmitting a probe request\nreceiving a broadcast beacon frame",
      "PAgP"
    ],
    "correct_answers": [
      "transmitting a probe request\nreceiving a broadcast beacon frame"
    ]
  },
  {
    "id": "s2_q7",
    "page": 7,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What address and prefix length is used when configuring an IPv6 default static route?",
    "options": [
      "2001:DB8::/32",
      "FC00::/7",
      "::/0",
      "FE80::/10"
    ],
    "correct_answers": [
      "::/0"
    ]
  },
  {
    "id": "s2_q8",
    "page": 8,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Match the description with the routing table entries.",
    "options": [
      "broadcast DHCPREQUEST",
      "Route source: D (EIGRP); destination: 10.3.0.0; metric: 21024000; administrative distance: 1; next hop:\n172.16.2.2; timestamp: 00:22:15.",
      "HSRP",
      "WPA2 Enterprise"
    ],
    "correct_answers": [
      "Route source: D (EIGRP); destination: 10.3.0.0; metric: 21024000; administrative distance: 1; next hop:\n172.16.2.2; timestamp: 00:22:15."
    ],
    "image": "images/set2_q8_1.png"
  },
  {
    "id": "s2_q9",
    "page": 9,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Which interface will be the exit interface to forward a data packet that has the destination IP address 172.18.109.152? Gateway of last resort is not set. 172.18.109.0/26 is variously subnetted, 7 subnets, 3 masks O 172.18.109.0/26 [110/10] via 172.18.32.1, 00:00:24, Serial0/0/0 O 172.18.109.64/26 [110/20] via 172.18.32.6, 00:00:56, Serial 0/0/1 O 172.18.109.128/26 [110/10] via 172.18.32.1, 00:00:24, Serial 0/0/0 C 172.18.109.192/27 is directly connected, GigabitEthernet0/0 L 172.18.109.193/27 is directly connected, GigabitEthernet0/0 C 172.18.109.224/27 is directly connected, GigabitEthernet0/1 L 172.18.109.225/27 is directly connected, GigabitEthernet0/1 172.18.32.0/24 is variably subnetted, 4 subnets, 2 masks C 172.18.32.0/30 is directly connected, Serial0/0/0 L 172.18.32.2/32 is directly connected, Serial0/0/0 C 172.18.32.4/30 is directly connected, Serial0/0/1 L 172.18.32.5/32 is directly connected, Serial0/0/1 S 172.18.33.0/26 [1/0] via 172.18.32.1, 00:00:24, Serial0/0/0 R1#",
    "options": [
      "FastEthernet0/1",
      "GigabitEthernet0/1",
      "Serial0/0/0",
      "FastEthernet0/0"
    ],
    "correct_answers": [
      "Serial0/0/0"
    ]
  },
  {
    "id": "s2_q10",
    "page": 10,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the dynamic routing protocol component to the characteristic.",
    "options": [
      "Data structures: tables or databases in RAM. Routing protocol messages: exchange routing information and\nmaintain network information. Algorithm: finite steps for choosing the best path.",
      "VLAN configuration",
      "turning on DHCP snooping",
      "DTP"
    ],
    "correct_answers": [
      "Data structures: tables or databases in RAM. Routing protocol messages: exchange routing information and\nmaintain network information. Algorithm: finite steps for choosing the best path."
    ]
  },
  {
    "id": "s2_q11",
    "page": 11,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which statement describes the behavior of a switch when the MAC address table is full?",
    "options": [
      "when packets are being dropped from a particular directly attached host",
      "the source MAC address and the incoming port",
      "It disables an unused port.",
      "It treats frames as unknown unicast and floods all incoming frames to all ports within the local VLAN."
    ],
    "correct_answers": [
      "It treats frames as unknown unicast and floods all incoming frames to all ports within the local VLAN."
    ]
  },
  {
    "id": "s2_q12",
    "page": 12,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which term describes the role of a Cisco switch in the 802.1X port- based access control?",
    "options": [
      "enabling DHCPv6 Guard",
      "GLBP",
      "authenticator",
      "DHCP starvation"
    ],
    "correct_answers": [
      "authenticator"
    ]
  },
  {
    "id": "s2_q13",
    "page": 13,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is a result of connecting two or more switches together?",
    "options": [
      "Configure either trunk port in the dynamic desirable mode.",
      "Ensure that the old default route has been removed from the company edge routers.",
      "It disables DTP on a non-trunking interface.",
      "The size of the broadcast domain is increased."
    ],
    "correct_answers": [
      "The size of the broadcast domain is increased."
    ]
  },
  {
    "id": "s2_q14",
    "page": 14,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A small publishing company has a network design such that when a broadcast is sent on the LAN, 200 devices receive the transmitted broadcast. How can the network administrator reduce the number of devices that receive broadcast traffic?",
    "options": [
      "Configure either trunk port in the dynamic desirable mode.",
      "The switch will forward the frame out all ports except the incoming port.",
      "Ensure that the old default route has been removed from the company edge routers.",
      "Segment the LAN into smaller LANs and route between them."
    ],
    "correct_answers": [
      "Segment the LAN into smaller LANs and route between them."
    ]
  },
  {
    "id": "s2_q15",
    "page": 15,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. How is a frame sent from PCA forwarded to PCC if the MAC address table on switch SW1 is empty?",
    "options": [
      "It treats frames as unknown unicast and floods all incoming frames to all ports within the local VLAN.",
      "SW1 floods the frame on all ports on SW1, excluding the port through which the frame entered the switch.",
      "The switch updates the refresh timer for the entry.",
      "the source MAC address and the incoming port"
    ],
    "correct_answers": [
      "SW1 floods the frame on all ports on SW1, excluding the port through which the frame entered the switch."
    ],
    "image": "images/set2_q15_1.png"
  },
  {
    "id": "s2_q16",
    "page": 16,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What are two switch characteristics that could help alleviate network congestion? (Choose two.)",
    "options": [
      "fast internal switching\nlarge frame buffers",
      "SSH",
      "CONTROLLER",
      "fe80::/10"
    ],
    "correct_answers": [
      "fast internal switching\nlarge frame buffers"
    ]
  },
  {
    "id": "s2_q17",
    "page": 17,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network engineer is configuring a LAN with a redundant first hop to make better use of the available network resources. Which protocol should the engineer implement?",
    "options": [
      "GLBP",
      "TACACS+",
      "PVST+",
      "VRRP"
    ],
    "correct_answers": [
      "GLBP"
    ]
  },
  {
    "id": "s2_q18",
    "page": 18,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the FHRP protocols to the appropriate description.",
    "options": [
      "WPA2 and AES",
      "VLAN configuration",
      "GLBP: Cisco gateway redundancy with load sharing. HSRP: Cisco active/standby gateway redundancy.\nVRRP: open-standard master/backup virtual gateway redundancy.",
      "management VLAN"
    ],
    "correct_answers": [
      "GLBP: Cisco gateway redundancy with load sharing. HSRP: Cisco active/standby gateway redundancy.\nVRRP: open-standard master/backup virtual gateway redundancy."
    ]
  },
  {
    "id": "s2_q19",
    "page": 19,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "After sticky learning of MAC addresses is enabled, what action is needed to prevent dynamically learned MAC addresses from being lost in the event that an associated interface goes down?",
    "options": [
      "Copy the running configuration to the startup configuration.",
      "It enables portfast on a specific switch interface.",
      "the source MAC address and the incoming port",
      "The switch updates the refresh timer for the entry."
    ],
    "correct_answers": [
      "Copy the running configuration to the startup configuration."
    ]
  },
  {
    "id": "s2_q20",
    "page": 20,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A small coffee shop is offering free Wi-Fi to customers. The network includes a wireless router and a DSL modem that is connected to the local phone company. What method is typically used to configure the connection to the phone company?",
    "options": [
      "Set the WAN connection in the wireless router as a DHCP client.",
      "Set the DSL modem as a DHCP client to get a public IP address from the wireless router.",
      "Set the connection between the wireless router and the DSL modem as a private IP network.",
      "Set the DSL modem as a DHCP client to the phone company and a DHCP server for the internal connection."
    ],
    "correct_answers": [
      "Set the WAN connection in the wireless router as a DHCP client."
    ]
  },
  {
    "id": "s2_q21",
    "page": 21,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the purpose with its DHCP message type.",
    "options": [
      "DTP",
      "VLAN configuration",
      "GLBP",
      "DHCPDISCOVER: locate available servers. DHCPOFFER: propose a lease. DHCPREQUEST: identify the\nselected server and lease. DHCPACK: confirm a successful lease. DHCPNAK: reject an invalid lease request."
    ],
    "correct_answers": [
      "DHCPDISCOVER: locate available servers. DHCPOFFER: propose a lease. DHCPREQUEST: identify the\nselected server and lease. DHCPACK: confirm a successful lease. DHCPNAK: reject an invalid lease request."
    ]
  },
  {
    "id": "s2_q22",
    "page": 22,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the spanning-tree feature with the protocol type.",
    "options": [
      "HSRP",
      "authenticator",
      "STP: original IEEE 802.1D. PVST+: Cisco per-VLAN implementation of 802.1D. RSTP: IEEE 802.1w, faster\nconvergence. Rapid PVST+: Cisco per-VLAN implementation of 802.1w. MSTP: IEEE standard that groups\nVLANs into fewer spanning-tree instances. MST: Cisco implementation of MSTP.",
      "VLAN configuration"
    ],
    "correct_answers": [
      "STP: original IEEE 802.1D. PVST+: Cisco per-VLAN implementation of 802.1D. RSTP: IEEE 802.1w, faster\nconvergence. Rapid PVST+: Cisco per-VLAN implementation of 802.1w. MSTP: IEEE standard that groups\nVLANs into fewer spanning-tree instances. MST: Cisco implementation of MSTP."
    ]
  },
  {
    "id": "s2_q23",
    "page": 23,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is an advantage of PVST+?",
    "options": [
      "S 10.17.2.0/24 [1/0] via 10.16.2.2",
      "SW1 floods the frame on all ports on SW1, excluding the port through which the frame entered the switch.",
      "PVST+ optimizes performance on the network through load sharing.",
      "The broadcast domain expands to all switches."
    ],
    "correct_answers": [
      "PVST+ optimizes performance on the network through load sharing."
    ]
  },
  {
    "id": "s2_q24",
    "page": 24,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which problem is evident if the show ip interface command shows that the interface is down and the line protocol is down?",
    "options": [
      "The switch will forward the frame out all ports except the incoming port.",
      "A cable has not been attached to the port.",
      "SW1 floods the frame on all ports on SW1, excluding the port through which the frame entered the switch.",
      "It uses the MAC-address-to-IP-address binding database to validate an ARP packet."
    ],
    "correct_answers": [
      "A cable has not been attached to the port."
    ]
  },
  {
    "id": "s2_q25",
    "page": 25,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A technician is configuring a new Cisco 2960 switch. What is the effect of issuing the BranchSw(config)#interface VLAN88 command?",
    "options": [
      "introducing a rogue switch and enabling trunking",
      "The allowed VLANs on the backup link were not configured correctly.",
      "dynamic desirable - trunk dynamic desirable - dynamic desirable dynamic desirable - dynamic auto",
      "It enters configuration mode for a switch virtual interface."
    ],
    "correct_answers": [
      "It enters configuration mode for a switch virtual interface."
    ]
  },
  {
    "id": "s2_q26",
    "page": 26,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "In what situation would a Layer 2 switch have an IP address configured?",
    "options": [
      "It disables DTP on a non-trunking interface.",
      "when packets are being dropped from a particular directly attached host",
      "when the Layer 2 switch needs to be remotely managed",
      "Configure either trunk port in the dynamic desirable mode."
    ],
    "correct_answers": [
      "when the Layer 2 switch needs to be remotely managed"
    ]
  },
  {
    "id": "s2_q27",
    "page": 27,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Which command would create a valid IPv6 default route?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "ipv6 route ::/0 2001:db8:acad:2::a"
    ]
  },
  {
    "id": "s2_q28",
    "page": 28,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. The routing table for R2 is as follows: Gateway of last resort is not set 10.0.0.0/30 is subnetted, 2 subnets C 10.0.0.0 is directly connected, Serial0/0/0 C 10.0.0.4 is directly connected, Serial0/0/1 192.168.10.0/26 is subnetted, 3 subnets S 192.168.10.0 is directly connected, Serial0/0/0 C 192.168.10.64 is directly connected, FastEthernet0/0 S 192.168.10.128 [1/0] via 10.0.0.6 What will router R2 do with a packet destined for 192.168.10.129?",
    "options": [
      "Remove the route using the no ip route command.",
      "send the packet out interface Serial0/0/1",
      "Check the configuration of the exit interface on the new static route.",
      "S 10.17.2.0/24 [1/0] via 10.16.2.2"
    ],
    "correct_answers": [
      "send the packet out interface Serial0/0/1"
    ],
    "image": "images/set2_q28_1.png"
  },
  {
    "id": "s2_q29",
    "page": 29,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Router R1 has an OSPF neighbor relationship with the ISP router over the 192.168.0.32 network. The 192.168.0.36 network link should serve as a backup when the OSPF link goes down. The floating static route command ip route 0.0.0.0 0.0.0.0 S0/0/1 100 was issued on R1 and now traffic is using the backup link even when the OSPF link is up and functioning. Which change should be made to the static route command so that traffic will only use the OSPF link when it is up?",
    "options": [
      "The route was manually entered by an administrator.",
      "the virtual IP address and the virtual MAC address for the HSRP group 1",
      "Remove the route using the no ip route command.",
      "Change the administrative distance to 120."
    ],
    "correct_answers": [
      "Change the administrative distance to 120."
    ],
    "image": "images/set2_q29_1.png"
  },
  {
    "id": "s2_q30",
    "page": 30,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A junior technician was adding a route to a LAN router. A traceroute to a device on the new network revealed a wrong path and unreachable status. What should be done or checked?",
    "options": [
      "Check the configuration of the exit interface on the new static route.",
      "The IP address of the default gateway router is not contained in the excluded address list.",
      "send the packet out interface Serial0/0/1",
      "The route was manually entered by an administrator."
    ],
    "correct_answers": [
      "Check the configuration of the exit interface on the new static route."
    ]
  },
  {
    "id": "s2_q31",
    "page": 31,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. When a packet arrives on interface Serial0/0/0 on R1, with a destination IP address of PC1, which two events occur? (Choose two)",
    "options": [
      "Router R1 will forward the packet out Gig0/1.\nRouter R1 will de-encapsulate the packet and encapsulate it in an Ethernet frame.",
      "rogue access point",
      "HSRP",
      "2682112"
    ],
    "correct_answers": [
      "Router R1 will forward the packet out Gig0/1.\nRouter R1 will de-encapsulate the packet and encapsulate it in an Ethernet frame."
    ],
    "image": "images/set2_q31_1.png"
  },
  {
    "id": "s2_q32",
    "page": 32,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. How was the host route 2001:DB8:CAFE:4::1/128 installed in the routing table?",
    "options": [
      "The IP address of the default gateway router is not contained in the excluded address list.",
      "Check the routing table for a missing static route.",
      "Check the configuration of the exit interface on the new static route.",
      "The route was manually entered by an administrator."
    ],
    "correct_answers": [
      "The route was manually entered by an administrator."
    ],
    "image": "images/set2_q32_1.png"
  },
  {
    "id": "s2_q33",
    "page": 33,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Which command will start the process to bundle two physical interfaces to create an EtherChannel group via LACP?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "interface range GigabitEthernet 0/4 - 5"
    ]
  },
  {
    "id": "s2_q34",
    "page": 34,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Based on the command output shown, what is the status of the EtherChannel?",
    "options": [
      "Configure the port as an 802.1q trunk port.",
      "The allowed VLANs on the backup link were not configured correctly.",
      "introducing a rogue switch and enabling trunking",
      "The EtherChannel is in use and functional as indicated by the SU and P flags in the command output."
    ],
    "correct_answers": [
      "The EtherChannel is in use and functional as indicated by the SU and P flags in the command output."
    ],
    "image": "images/set2_q34_1.png"
  },
  {
    "id": "s2_q35",
    "page": 35,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Refer to the exhibit. DLS1 is connected to another switch, DLS2, via a trunk link. A host that is connected to DLS1 is not able to communicate to a host that is connected to DLS2, even though they are both in VLAN 99. Which command should be added to Fa0/1 on DLS1 to correct the problem?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "switchport trunk native vlan 66"
    ],
    "image": "images/set2_q35_1.png"
  },
  {
    "id": "s2_q36",
    "page": 36,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which type of traffic is designed for a native VLAN?",
    "options": [
      "wireless router",
      "floating static route",
      "untagged",
      "traps"
    ],
    "correct_answers": [
      "untagged"
    ]
  },
  {
    "id": "s2_q37",
    "page": 37,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. PC-A and PC-B are both in VLAN 60. PC-A is unable to communicate with PC-B. What is the problem?",
    "options": [
      "The encapsulation is misconfigured on a subinterface.",
      "The allowed VLANs on the backup link were not configured correctly.",
      "It enables DAI on specific switch interfaces previously configured with DHCP snooping.",
      "The VLAN that is used by PC-A is not in the list of allowed VLANs on the trunk."
    ],
    "correct_answers": [
      "The VLAN that is used by PC-A is not in the list of allowed VLANs on the trunk."
    ],
    "image": "images/set2_q37_1.png"
  },
  {
    "id": "s2_q38",
    "page": 38,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the DTP mode with its function.",
    "options": [
      "authenticator",
      "WPA2 Enterprise",
      "Dynamic auto: passive trunk negotiation; trunks with trunk or desirable neighbors. Dynamic desirable: actively\nnegotiates a trunk. Trunk: permanent trunk mode. Nonegotiate: disables DTP negotiation; configure the link\nmode manually.",
      "wireless router"
    ],
    "correct_answers": [
      "Dynamic auto: passive trunk negotiation; trunks with trunk or desirable neighbors. Dynamic desirable: actively\nnegotiates a trunk. Trunk: permanent trunk mode. Nonegotiate: disables DTP negotiation; configure the link\nmode manually."
    ]
  },
  {
    "id": "s2_q39",
    "page": 39,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What type of VLAN is configured specifically for network traffic such as SSH, Telnet, HTTPS, HTTP, and SNMP?",
    "options": [
      "management VLAN",
      "VTP",
      "Dynamic ARP Inspection",
      "WPA2 Enterprise"
    ],
    "correct_answers": [
      "management VLAN"
    ]
  },
  {
    "id": "s2_q40",
    "page": 40,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. The users on the LAN network of R1 cannot receive an IPv6 address from the configured stateful DHCPv6 server. What is missing from the stateful DHCPv6 configuration on router R1?",
    "options": [
      "The FA0/0 interface is missing the command that informs the clients to use stateful DHCPv6.",
      "The ip helper-address command is missing.",
      "to Fa0/1, Fa0/2, and Fa0/3 only",
      "1. DHCPDISCOVER. 2. DHCPOFFER. 3. DHCPREQUEST. 4. DHCPACK."
    ],
    "correct_answers": [
      "The FA0/0 interface is missing the command that informs the clients to use stateful DHCPv6."
    ],
    "image": "images/set2_q40_1.png"
  },
  {
    "id": "s2_q41",
    "page": 41,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "A network administrator is implementing DHCPv6 for the company. The administrator configures a router to send RA messages with M flag as 1 by using the interface command ipv6 nd managed-config-flag. What effect will this configuration have on the operation of the clients?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "ipv6 nd managed-config-flag\nClients must use all configuration information that is provided by a DHCPv6 server."
    ]
  },
  {
    "id": "s2_q42",
    "page": 42,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Refer to the exhibit. A network administrator is troubleshooting a problem with EtherChannel. What command was used to produce the exhibited output?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "show interfaces fastethernet 0/11 etherchannel"
    ],
    "image": "images/set2_q42_1.png"
  },
  {
    "id": "s2_q43",
    "page": 43,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. The administrator wants to enable port security on an interface on switch S1, but the command was rejected. Which conclusion can be drawn?",
    "options": [
      "MAC address table overflow",
      "all PortFast-enabled ports",
      "User accounts must be configured locally on each device, which is an unscalable authentication solution.",
      "The interface must be initially configured with the switchport mode access command."
    ],
    "correct_answers": [
      "The interface must be initially configured with the switchport mode access command."
    ],
    "image": "images/set2_q43_1.png"
  },
  {
    "id": "s2_q44",
    "page": 44,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "On which port should Dynamic ARP Inspection (DAI) be configured on a switch?",
    "options": [
      "so that the attacker can see frames that are destined for other hosts",
      "The VLANs for user access ports should be different VLANs than any native VLANs used on trunk ports.",
      "It enables port security on an interface.",
      "an uplink port to another switch"
    ],
    "correct_answers": [
      "an uplink port to another switch"
    ]
  },
  {
    "id": "s2_q45",
    "page": 45,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. A network administrator is configuring DAI on switch SW1. What is the result of entering the exhibited commands?",
    "options": [
      "DAI will validate only the destination MAC addresses.",
      "sticky secure MAC addresses",
      "so that the attacker can see frames that are destined for other hosts",
      "It checks the source L2 address in the Ethernet header against the sender L2 address in the ARP body."
    ],
    "correct_answers": [
      "DAI will validate only the destination MAC addresses."
    ],
    "image": "images/set2_q45_1.png"
  },
  {
    "id": "s2_q46",
    "page": 46,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which Cisco solution helps prevent ARP spoofing and ARP poisoning attacks?",
    "options": [
      "Enable port security.",
      "EtherChannel",
      "Dynamic ARP Inspection",
      "wireless router"
    ],
    "correct_answers": [
      "Dynamic ARP Inspection"
    ]
  },
  {
    "id": "s2_q47",
    "page": 47,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the reason for disabling SSID broadcasting and changing the default SSID on a wireless access point?",
    "options": [
      "It identifies the VLAN number.",
      "Users will not be able to use the WLAN.",
      "Wireless clients must then have the SSID manually configured to connect to the wireless network.",
      "The switch replaces the old entry and uses the more current port."
    ],
    "correct_answers": [
      "Wireless clients must then have the SSID manually configured to connect to the wireless network."
    ]
  },
  {
    "id": "s2_q48",
    "page": 48,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What are two characteristics of Cisco Express Forwarding (CEF)? (Choose two.)",
    "options": [
      "CONTROLLER",
      "Serial0/0/0",
      "Trunk2",
      "This is the fastest forwarding mechanism on Cisco routers and multilayer switches.\nPackets are forwarded based on information in the FIB and an adjacency table."
    ],
    "correct_answers": [
      "This is the fastest forwarding mechanism on Cisco routers and multilayer switches.\nPackets are forwarded based on information in the FIB and an adjacency table."
    ]
  },
  {
    "id": "s2_q49",
    "page": 49,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator of a college is configuring WLAN security with WPA2 Enterprise authentication. Which server is required when deploying this type of authentication?",
    "options": [
      "LACP",
      "RADIUS",
      "STP",
      "TACACS+"
    ],
    "correct_answers": [
      "RADIUS"
    ]
  },
  {
    "id": "s2_q50",
    "page": 50,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is a potential issue when using the WLC to upgrade and deploy the latest firmware image to all APs?",
    "options": [
      "Users will not be able to use the WLAN.",
      "Create static routes to all internal networks and a default route to the internet.",
      "to facilitate group configuration and management of multiple WLANs through a WLC",
      "to reduce outsiders intercepting data or accessing the wireless network by using a well-known address range"
    ],
    "correct_answers": [
      "Users will not be able to use the WLAN."
    ]
  },
  {
    "id": "s2_q51",
    "page": 51,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is configuring a WLC to provide WLAN access to users in an office building. When testing the newly created WLAN, the administrator does not see the SSID from a wireless device. What is a possible cause?",
    "options": [
      "to facilitate group configuration and management of multiple WLANs through a WLC",
      "The new WLAN needs to be enabled.",
      "a key that matches the key on the AP",
      "to reduce outsiders intercepting data or accessing the wireless network by using a well-known address range"
    ],
    "correct_answers": [
      "The new WLAN needs to be enabled."
    ]
  },
  {
    "id": "s2_q52",
    "page": 52,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the best way to prevent a VLAN hopping attack?",
    "options": [
      "Disable trunk negotiation for trunk ports and statically set nontrunk ports as access ports.",
      "introducing a rogue switch and enabling trunking",
      "The VLAN that is used by PC-A is not in the list of allowed VLANs on the trunk.",
      "It enters configuration mode for a switch virtual interface."
    ],
    "correct_answers": [
      "Disable trunk negotiation for trunk ports and statically set nontrunk ports as access ports."
    ]
  },
  {
    "id": "s2_q53",
    "page": 53,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "An administrator has configured a DHCPv4 relay router and issued these commands: Router(config)# interface g0/0 Router(config-if)# ip address 10.0.1.1 255.255.255.0 Router(config-if)# no shutdown Router(config-if)# exit Router(config)# ip dhcp pool RELAY Router(dhcp-config)# end The clients are not receiving IP parameters from the DHCPv4 server. What is a possible cause?",
    "options": [
      "The state is not maintained by the DHCPv6 server under stateless DHCPv6 operation.",
      "The ip helper-address command is missing.",
      "It enables DHCP snooping globally on a switch.",
      "The FA0/0 interface is missing the command that informs the clients to use stateful DHCPv6."
    ],
    "correct_answers": [
      "The ip helper-address command is missing."
    ]
  },
  {
    "id": "s2_q54",
    "page": 54,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Consider the following command: ip route 192.168.10.0 255.255.255.0 10.10.10.2 5 What does the 5 at the end of the command signify?",
    "options": [
      "STP",
      "SLAAC",
      "floating static route",
      "administrative distance"
    ],
    "correct_answers": [
      "administrative distance"
    ]
  },
  {
    "id": "s2_q55",
    "page": 55,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which three components are combined to form a bridge ID? (Choose three.)",
    "options": [
      "WLANs",
      "VLAN configuration",
      "extended system ID\nbridge priority\nMAC address",
      "PAgP"
    ],
    "correct_answers": [
      "extended system ID\nbridge priority\nMAC address"
    ]
  },
  {
    "id": "s2_q56",
    "page": 56,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. What will router R1 do with a packet that has a destination IPv6 address of 2001:db8:cafe:5::1?",
    "options": [
      "forward the packet out Serial0/0/0",
      "It displays the IP-to-MAC address associations for switch interfaces.",
      "1. DHCPDISCOVER. 2. DHCPOFFER. 3. DHCPREQUEST. 4. DHCPACK.",
      "The state is not maintained by the DHCPv6 server under stateless DHCPv6 operation."
    ],
    "correct_answers": [
      "forward the packet out Serial0/0/0"
    ],
    "image": "images/set2_q56_1.png"
  },
  {
    "id": "s2_q57",
    "page": 57,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Refer to the exhibit. Currently router R1 uses an EIGRP route learned from Branch2 to reach the 10.10.0.0/16 network. Which floating static route would create a backup route to the 10.10.0.0/16 network in the event that the link between R1 and Branch2 goes down?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "ip route 10.10.0.0 255.255.0.0 209.165.200.225 100"
    ],
    "image": "images/set2_q57_1.png"
  },
  {
    "id": "s2_q58",
    "page": 58,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. R1 was configured with the static route command ip route 209.165.200.224 255.255.255.224 S0/0/0 and consequently users on network 172.16.0.0/16 are unable to reach resources on the Internet. How should this static route be changed to allow user traffic from the LAN to reach the Internet? CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-3",
    "options": [
      "to facilitate group configuration and management of multiple WLANs through a WLC",
      "Set the WAN connection in the wireless router as a DHCP client.",
      "Change the destination network and mask to 0.0.0.0 0.0.0.0",
      "Wireless clients must then have the SSID manually configured to connect to the wireless network."
    ],
    "correct_answers": [
      "Change the destination network and mask to 0.0.0.0 0.0.0.0"
    ],
    "image": "images/set2_q58_1.png"
  },
  {
    "id": "s2_q59",
    "page": 59,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Which option shows a correctly configured IPv4 default static route?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "ip route 0.0.0.0 0.0.0.0 S0/0/0"
    ]
  },
  {
    "id": "s2_q60",
    "page": 60,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Refer to the exhibit. Which static route command can be entered on R1 to forward traffic to the LAN connected to R2? CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-5",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "ipv6 route 2001:db8:12:10::/64 S0/0/1 fe80::2"
    ],
    "image": "images/set2_q60_1.png"
  },
  {
    "id": "s2_q61",
    "page": 61,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is a method to launch a VLAN hopping attack?",
    "options": [
      "introducing a rogue switch and enabling trunking",
      "The encapsulation is misconfigured on a subinterface.",
      "Disable trunk negotiation for trunk ports and statically set nontrunk ports as access ports.",
      "RTA is using the same subnet for VLAN 20 and VLAN 30."
    ],
    "correct_answers": [
      "introducing a rogue switch and enabling trunking"
    ]
  },
  {
    "id": "s2_q62",
    "page": 62,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A cybersecurity analyst is using the macof tool to evaluate configurations of switches deployed in the backbone network of an organization. Which type of LAN attack is the analyst targeting during this evaluation?",
    "options": [
      "all PortFast-enabled ports",
      "sticky secure MAC addresses",
      "rogue switches on a network",
      "MAC address table overflow"
    ],
    "correct_answers": [
      "MAC address table overflow"
    ]
  },
  {
    "id": "s2_q63",
    "page": 63,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. A network administrator is configuring a router as a DHCPv6 server. The administrator issues a show ipv6 dhcp pool command to verify the configuration. Which statement explains the reason that the number of active clients is 0?",
    "options": [
      "1. DHCPDISCOVER. 2. DHCPOFFER. 3. DHCPREQUEST. 4. DHCPACK.",
      "The state is not maintained by the DHCPv6 server under stateless DHCPv6 operation.",
      "The interface is incorrect.",
      "It displays the IP-to-MAC address associations for switch interfaces."
    ],
    "correct_answers": [
      "The state is not maintained by the DHCPv6 server under stateless DHCPv6 operation."
    ],
    "image": "images/set2_q63_1.png"
  },
  {
    "id": "s2_q64",
    "page": 64,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. A network administrator configured routers R1 and R2 as part of HSRP group 1. After the routers have been reloaded, a user on Host1 complained of lack of connectivity to the Internet The network administrator issued the show standby brief command on both routers to verify the HSRP operations. In addition, the administrator observed the ARP table on Host1. Which entry should be seen in the ARP table on Host1 in order to gain connectivity to the Internet?",
    "options": [
      "Remove the route using the no ip route command.",
      "Check the routing table for a missing static route.",
      "the virtual IP address and the virtual MAC address for the HSRP group 1",
      "The IP address of the default gateway router is not contained in the excluded address list."
    ],
    "correct_answers": [
      "the virtual IP address and the virtual MAC address for the HSRP group 1"
    ],
    "image": "images/set2_q64_1.png"
  },
  {
    "id": "s2_q65",
    "page": 65,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the forwarding characteristic to its type.",
    "options": [
      "Cut-through: begins forwarding after reading the destination MAC address; low latency; may forward invalid\nframes. Store-and-forward: receives the entire frame and checks for errors; forwards valid frames.",
      "WPA2 Enterprise",
      "HSRP",
      "DTP"
    ],
    "correct_answers": [
      "Cut-through: begins forwarding after reading the destination MAC address; low latency; may forward invalid\nframes. Store-and-forward: receives the entire frame and checks for errors; forwards valid frames."
    ],
    "image": "images/set2_q65_1.png"
  },
  {
    "id": "s2_q66",
    "page": 66,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which statement is correct about how a Layer 2 switch determines how to forward frames?",
    "options": [
      "The switch updates the refresh timer for the entry.",
      "MAC address of the virtual router",
      "Frame forwarding decisions are based on MAC address and port mappings in the CAM table.",
      "Copy the running configuration to the startup configuration."
    ],
    "correct_answers": [
      "Frame forwarding decisions are based on MAC address and port mappings in the CAM table."
    ]
  },
  {
    "id": "s2_q67",
    "page": 67,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which statement describes a result after multiple Cisco LAN switches are interconnected?",
    "options": [
      "STP will block one of the redundant links.",
      "Frame forwarding decisions are based on MAC address and port mappings in the CAM table.",
      "The size of the broadcast domain is increased.",
      "The broadcast domain expands to all switches."
    ],
    "correct_answers": [
      "The broadcast domain expands to all switches."
    ]
  },
  {
    "id": "s2_q68",
    "page": 68,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the link state to the interface and protocol status.",
    "options": [
      "The size of the broadcast domain is increased.",
      "Layer 1 problem: down/down. Layer 2 problem: up/down. Disabled: administratively down. Operational: up/up.",
      "PortFast is not configured on all access ports.",
      "rogue switches on a network"
    ],
    "correct_answers": [
      "Layer 1 problem: down/down. Layer 2 problem: up/down. Disabled: administratively down. Operational: up/up."
    ],
    "image": "images/set2_q68_1.png"
  },
  {
    "id": "s2_q69",
    "page": 69,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "An administrator is trying to remove configurations from a switch. After using the command erase startup-config and reloading the switch, the administrator finds that VLANs 10 and 100 still exist on the switch. Why were these VLANs not removed?",
    "options": [
      "HSRP",
      "WPA2 and AES",
      "Because these VLANs are stored in a file that is called vlan.dat that is located in flash memory, this file must\nbe manually deleted.",
      "STP"
    ],
    "correct_answers": [
      "Because these VLANs are stored in a file that is called vlan.dat that is located in flash memory, this file must\nbe manually deleted."
    ]
  },
  {
    "id": "s2_q70",
    "page": 70,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the description to the correct VLAN type.",
    "options": [
      "untagged",
      "HSRP",
      "Data VLAN: user-generated traffic. Default VLAN: initial port membership. Management VLAN: switch\nmanagement access using an IP address. Native VLAN: untagged traffic across an 802.1Q trunk.",
      "CONTROLLER"
    ],
    "correct_answers": [
      "Data VLAN: user-generated traffic. Default VLAN: initial port membership. Management VLAN: switch\nmanagement access using an IP address. Native VLAN: untagged traffic across an 802.1Q trunk."
    ],
    "image": "images/set2_q70_1.png"
  },
  {
    "id": "s2_q71",
    "page": 71,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. A network administrator has connected two switches together using EtherChannel technology. If STP is running, what will be the end result?",
    "options": [
      "Copy the running configuration to the startup configuration.",
      "STP will block one of the redundant links.",
      "alternate, designated, root, root",
      "the source MAC address and the incoming port"
    ],
    "correct_answers": [
      "STP will block one of the redundant links."
    ],
    "image": "images/set2_q71_1.png"
  },
  {
    "id": "s2_q72",
    "page": 72,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is a secure configuration option for remote access to a network device?",
    "options": [
      "EtherChannel",
      "Configure SSH.",
      "enabling DHCPv6 Guard",
      "channels 1, 6, and 11"
    ],
    "correct_answers": [
      "Configure SSH."
    ]
  },
  {
    "id": "s2_q73",
    "page": 73,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which wireless encryption method is the most secure?",
    "options": [
      "WPA2 and AES",
      "WPA2 Personal",
      "WPA and TKIP",
      "WPA2 with AES"
    ],
    "correct_answers": [
      "WPA2 with AES"
    ]
  },
  {
    "id": "s2_q74",
    "page": 74,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "After attaching four PCs to the switch ports, configuring the SSID and setting authentication properties for a small office network, a technician successfully tests the connectivity of all PCs that are connected to the switch and WLAN. A firewall is then configured on the device prior to connecting it to the Internet. What type of network device includes all of the described features?",
    "options": [
      "management VLAN",
      "GLBP",
      "SSH",
      "wireless router"
    ],
    "correct_answers": [
      "wireless router"
    ]
  },
  {
    "id": "s2_q75",
    "page": 75,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Host A has sent a packet to host B. What will be the source MAC and IP addresses on the packet when it arrives at host B? CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-21",
    "options": [
      "Source MAC: 00E0.FE91.7799 Source IP: 10.1.1.10",
      "to facilitate group configuration and management of multiple WLANs through a WLC",
      "to provide privacy and integrity to wireless traffic by using encryption",
      "Set the WAN connection in the wireless router as a DHCP client."
    ],
    "correct_answers": [
      "Source MAC: 00E0.FE91.7799 Source IP: 10.1.1.10"
    ],
    "image": "images/set2_q75_1.png"
  },
  {
    "id": "s2_q76",
    "page": 76,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. In addition to static routes directing traffic to networks 10.10.0.0/16 and 10.20.0.0/16, Router HQ is also configured with the following command: ip route 0.0.0.0 0.0.0.0 serial 0/1/1 What is the purpose of this command? CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-23",
    "options": [
      "WPA2 with AES",
      "::/0",
      "SLAAC",
      "Packets with a destination network that is not 10.10.0.0/16 or is not 10.20.0.0/16 or is not a directly connected\nnetwork will be forwarded to the Internet."
    ],
    "correct_answers": [
      "Packets with a destination network that is not 10.10.0.0/16 or is not 10.20.0.0/16 or is not a directly connected\nnetwork will be forwarded to the Internet."
    ],
    "image": "images/set2_q76_1.png"
  },
  {
    "id": "s2_q77",
    "page": 77,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What protocol or technology disables redundant paths to eliminate Layer 2 loops?",
    "options": [
      "OSPF",
      "LACP",
      "EIGRP",
      "STP"
    ],
    "correct_answers": [
      "STP"
    ]
  },
  {
    "id": "s2_q78",
    "page": 78,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Based on the exhibited configuration and output, why is VLAN 99 missing? CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-25",
    "options": [
      "Source MAC: 00E0.FE91.7799 Source IP: 10.1.1.10",
      "because VLAN 99 has not yet been created",
      "The switch replaces the old entry and uses the more current port.",
      "It identifies the VLAN number."
    ],
    "correct_answers": [
      "because VLAN 99 has not yet been created"
    ],
    "image": "images/set2_q78_1.png"
  },
  {
    "id": "s2_q79",
    "page": 79,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which two VTP modes allow for the creation, modification, and deletion of VLANs on the local switch? (Choose two.)",
    "options": [
      "VLAN configuration",
      "authenticator",
      "server\ntransparent",
      "RADIUS"
    ],
    "correct_answers": [
      "server\ntransparent"
    ]
  },
  {
    "id": "s2_q80",
    "page": 80,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which three steps should be taken before moving a Cisco switch to a new VTP management domain? (Choose three.)",
    "options": [
      "wireless router",
      "Dynamic ARP Inspection",
      "Configure the switch with the name of the new management domain.\nSelect the correct VTP mode and version.\nReboot the switch.",
      "Enable port security."
    ],
    "correct_answers": [
      "Configure the switch with the name of the new management domain.\nSelect the correct VTP mode and version.\nReboot the switch."
    ]
  },
  {
    "id": "s2_q81",
    "page": 81,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is preparing the implementation of Rapid PVST+ on a production network. How are the Rapid PVST+ link types determined on the switch interfaces?",
    "options": [
      "to provide privacy and integrity to wireless traffic by using encryption",
      "Change the destination network and mask to 0.0.0.0 0.0.0.0",
      "Wireless clients must then have the SSID manually configured to connect to the wireless network.",
      "Link types are determined automatically."
    ],
    "correct_answers": [
      "Link types are determined automatically."
    ]
  },
  {
    "id": "s2_q82",
    "page": 82,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. All the displayed switches are Cisco 2960 switches with the same default priority and operating at the same bandwidth. Which three ports will be STP designated ports? (Choose three.) CCNA 2 v7 Switching Routing and Wireless Essentials-Version-Final-Answers-29",
    "options": [
      "WPA2 and AES",
      "fa0/13\nfa0/10\nfa0/21",
      "management VLAN",
      "HSRP"
    ],
    "correct_answers": [
      "fa0/13\nfa0/10\nfa0/21"
    ],
    "image": "images/set2_q82_1.png"
  },
  {
    "id": "s2_q83",
    "page": 83,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "How will a router handle static routing differently if Cisco Express Forwarding is disabled?",
    "options": [
      "Check the routing table for a missing static route.",
      "Ethernet multiaccess interfaces will require fully specified static routes to avoid routing inconsistencies.",
      "The route was manually entered by an administrator.",
      "Remove the route using the no ip route command."
    ],
    "correct_answers": [
      "Ethernet multiaccess interfaces will require fully specified static routes to avoid routing inconsistencies."
    ]
  },
  {
    "id": "s2_q84",
    "page": 84,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Compared with dynamic routes, what are two advantages of using static routes on a router? (Choose two.)",
    "options": [
      "They improve network security.\nThey use fewer router resources.",
      "VLAN configuration",
      "authenticator",
      "enabling DHCPv6 Guard"
    ],
    "correct_answers": [
      "They improve network security.\nThey use fewer router resources."
    ]
  },
  {
    "id": "s2_q85",
    "page": 85,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Which route was configured as a static route to a specific network using the next-hop address?",
    "options": [
      "Ethernet multiaccess interfaces will require fully specified static routes to avoid routing inconsistencies.",
      "The route was manually entered by an administrator.",
      "Remove the route using the no ip route command.",
      "S 10.17.2.0/24 [1/0] via 10.16.2.2"
    ],
    "correct_answers": [
      "S 10.17.2.0/24 [1/0] via 10.16.2.2"
    ],
    "image": "images/set2_q85_1.png"
  },
  {
    "id": "s2_q86",
    "page": 86,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the effect of entering the spanning-tree portfast configuration command on a switch?",
    "options": [
      "The switch will forward the frame out all ports except the incoming port.",
      "The broadcast domain expands to all switches.",
      "It enables portfast on a specific switch interface.",
      "SW1 floods the frame on all ports on SW1, excluding the port through which the frame entered the switch."
    ],
    "correct_answers": [
      "It enables portfast on a specific switch interface."
    ]
  },
  {
    "id": "s2_q87",
    "page": 87,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the IPv6 prefix that is used for link-local addresses?",
    "options": [
      "2001:DB8::/32",
      "FE80::/10",
      "FC00::/7",
      "FF02::1"
    ],
    "correct_answers": [
      "FE80::/10"
    ]
  },
  {
    "id": "s2_q88",
    "page": 88,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which two statements are characteristics of routed ports on a multilayer switch? (Choose two.)",
    "options": [
      "In a switched network, they are mostly configured between switches at the core and distribution layers.\nThey are not associated with a particular VLAN.",
      "stateful",
      "restrict",
      "WPA2 and AES"
    ],
    "correct_answers": [
      "In a switched network, they are mostly configured between switches at the core and distribution layers.\nThey are not associated with a particular VLAN."
    ]
  },
  {
    "id": "s2_q89",
    "page": 89,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Successful inter-VLAN routing has been operating on a network with multiple VLANs across multiple switches for some time. When an inter- switch trunk link fails and Spanning Tree Protocol brings up a backup trunk link, it is reported that hosts on two VLANs can access some, but not all the network resources that could be accessed previously. Hosts on all other VLANS do not have this problem. What is the most likely cause of this problem?",
    "options": [
      "It enables DAI on specific switch interfaces previously configured with DHCP snooping.",
      "It enters configuration mode for a switch virtual interface.",
      "The allowed VLANs on the backup link were not configured correctly.",
      "dynamic desirable - trunk dynamic desirable - dynamic desirable dynamic desirable - dynamic auto"
    ],
    "correct_answers": [
      "The allowed VLANs on the backup link were not configured correctly."
    ]
  },
  {
    "id": "s2_q90",
    "page": 90,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What action takes place when a frame entering a switch has a multicast destination MAC address?",
    "options": [
      "when the Layer 2 switch needs to be remotely managed",
      "alternate, designated, root, root",
      "Ensure that the old default route has been removed from the company edge routers.",
      "The switch will forward the frame out all ports except the incoming port."
    ],
    "correct_answers": [
      "The switch will forward the frame out all ports except the incoming port."
    ]
  },
  {
    "id": "s2_q91",
    "page": 91,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Select the three PAgP channel establishment modes. (Choose three.)",
    "options": [
      "turning on DHCP snooping",
      "fe80::/10",
      "enabling DHCPv6 Guard",
      "auto\ndesirable\non"
    ],
    "correct_answers": [
      "auto\ndesirable\non"
    ]
  },
  {
    "id": "s2_q92",
    "page": 92,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A static route has been configured on a router. However, the destination network no longer exists. What should an administrator do to remove the static route from the routing table?",
    "options": [
      "S 10.17.2.0/24 [1/0] via 10.16.2.2",
      "Remove the route using the no ip route command.",
      "Ethernet multiaccess interfaces will require fully specified static routes to avoid routing inconsistencies.",
      "The IP address of the default gateway router is not contained in the excluded address list."
    ],
    "correct_answers": [
      "Remove the route using the no ip route command."
    ]
  },
  {
    "id": "s2_q93",
    "page": 93,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. What can be concluded about the configuration shown on R1?",
    "options": [
      "The ip helper-address command was applied on the wrong interface.",
      "the virtual IP address and the virtual MAC address for the HSRP group 1",
      "SW1 floods the frame on all ports on SW1, excluding the port through which the frame entered the switch.",
      "R1 is configured as a DHCPv4 relay agent."
    ],
    "correct_answers": [
      "R1 is configured as a DHCPv4 relay agent."
    ],
    "image": "images/set2_q93_1.png"
  },
  {
    "id": "s2_q94",
    "page": 94,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the step to each switch boot sequence description.",
    "options": [
      "Configure SSH.",
      "Trunk2",
      "administrative distance",
      "1. Execute POST. 2. Load the boot loader. 3. Initialize the CPU. 4. Initialize flash. 5. Locate and load Cisco\nIOS."
    ],
    "correct_answers": [
      "1. Execute POST. 2. Load the boot loader. 3. Initialize the CPU. 4. Initialize flash. 5. Locate and load Cisco\nIOS."
    ],
    "image": "images/set2_q94_1.png"
  },
  {
    "id": "s2_q95",
    "page": 95,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. R1 has been configured as shown. However, PC1 is not able to receive an IPv4 address. What is the problem?",
    "options": [
      "A cable has not been attached to the port.",
      "Frame forwarding decisions are based on MAC address and port mappings in the CAM table.",
      "The ip helper-address command was applied on the wrong interface.",
      "The route was manually entered by an administrator."
    ],
    "correct_answers": [
      "The ip helper-address command was applied on the wrong interface."
    ],
    "image": "images/set2_q95_1.png"
  },
  {
    "id": "s2_q96",
    "page": 96,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What two default wireless router settings can affect network security? (Choose two.)",
    "options": [
      "management VLAN",
      "Trunk2",
      "The SSID is broadcast.\nA well-known administrator password is set.",
      "FE80::/10"
    ],
    "correct_answers": [
      "The SSID is broadcast.\nA well-known administrator password is set."
    ]
  },
  {
    "id": "s2_q97",
    "page": 97,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the common term given to SNMP log messages that are generated by network devices and sent to the SNMP server?",
    "options": [
      "untagged",
      "WPA2 Enterprise",
      "DTP",
      "traps"
    ],
    "correct_answers": [
      "traps"
    ]
  },
  {
    "id": "s2_q98",
    "page": 98,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is adding a new WLAN on a Cisco 3500 series WLC. Which tab should the administrator use to create a new VLAN interface to be used for the new WLAN?",
    "options": [
      "DTP",
      "enabling DHCPv6 Guard",
      "CONTROLLER",
      "PAgP"
    ],
    "correct_answers": [
      "CONTROLLER"
    ]
  },
  {
    "id": "s2_q99",
    "page": 99,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is configuring a WLAN. Why would the administrator change the default DHCP IPv4 addresses on an AP?",
    "options": [
      "to reduce outsiders intercepting data or accessing the wireless network by using a well-known address range",
      "The new WLAN needs to be enabled.",
      "Users will not be able to use the WLAN.",
      "to restrict access to the WLAN by authorized, authenticated users only"
    ],
    "correct_answers": [
      "to reduce outsiders intercepting data or accessing the wireless network by using a well-known address range"
    ]
  },
  {
    "id": "s2_q100",
    "page": 100,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which two functions are performed by a WLC when using split media access control (MAC)? (Choose two.)",
    "options": [
      "administrative distance",
      "enabling DHCPv6 Guard",
      "frame translation to other protocols\nassociation and re-association of roaming clients",
      "management VLAN"
    ],
    "correct_answers": [
      "frame translation to other protocols\nassociation and re-association of roaming clients"
    ]
  },
  {
    "id": "s2_q101",
    "page": 101,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "On what switch ports should BPDU guard be enabled to enhance STP stability?",
    "options": [
      "MAC address table overflow",
      "It checks the source L2 address in the Ethernet header against the sender L2 address in the ARP body.",
      "all PortFast-enabled ports",
      "The interface must be initially configured with the switchport mode access command."
    ],
    "correct_answers": [
      "all PortFast-enabled ports"
    ]
  },
  {
    "id": "s2_q102",
    "page": 102,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which network attack is mitigated by enabling BPDU guard?",
    "options": [
      "User accounts must be configured locally on each device, which is an unscalable authentication solution.",
      "DAI will validate only the destination MAC addresses.",
      "rogue switches on a network",
      "all PortFast-enabled ports"
    ],
    "correct_answers": [
      "rogue switches on a network"
    ]
  },
  {
    "id": "s2_q103",
    "page": 103,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Why is DHCP snooping required when using the Dynamic ARP Inspection feature?",
    "options": [
      "The FA0/0 interface is missing the command that informs the clients to use stateful DHCPv6.",
      "1. DHCPDISCOVER. 2. DHCPOFFER. 3. DHCPREQUEST. 4. DHCPACK.",
      "The ip helper-address command is missing.",
      "It uses the MAC-address-to-IP-address binding database to validate an ARP packet."
    ],
    "correct_answers": [
      "It uses the MAC-address-to-IP-address binding database to validate an ARP packet."
    ]
  },
  {
    "id": "s2_q104",
    "page": 104,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. What is the metric to forward a data packet with the IPv6 destination address 2001:DB8:ACAD:E:240:BFF:FED4:9DD2?",
    "options": [
      "2682112",
      "WLANs",
      "::/0",
      "traps"
    ],
    "correct_answers": [
      "2682112"
    ],
    "image": "images/set2_q104_1.png"
  },
  {
    "id": "s2_q105",
    "page": 105,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is configuring a new Cisco switch for remote management access. Which three items must be configured on the switch for the task? (Choose three.)",
    "options": [
      "stateful",
      "HSRP",
      "IP address\nvty lines\ndefault gateway",
      "VTP"
    ],
    "correct_answers": [
      "IP address\nvty lines\ndefault gateway"
    ]
  },
  {
    "id": "s2_q106",
    "page": 106,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Refer to the exhibit. Which statement shown in the output allows router R1 to respond to stateless DHCPv6 requests?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "ipv6 nd other-config-flag"
    ],
    "image": "images/set2_q106_1.png"
  },
  {
    "id": "s2_q107",
    "page": 107,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Refer to the exhibit. A Layer 3 switch routes for three VLANs and connects to a router for Internet connectivity. Which two configurations would be applied to the switch? (Choose two.) CCNA-2-v7-exam-answers-57",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "(config)# interface gigabitethernet 1/1 (config-if)# no switchport (config-if)# ip address 192.168.1.2\n255.255.255.252\n(config)# ip routing"
    ],
    "image": "images/set2_q107_1.png"
  },
  {
    "id": "s2_q108",
    "page": 108,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A technician is troubleshooting a slow WLAN and decides to use the split-the-traffic approach. Which two parameters would have to be configured to do this? (Choose two.)",
    "options": [
      "CONTROLLER",
      "2682112",
      "Configure the 5 GHz band for streaming multimedia and time sensitive traffic.\nConfigure the 2.4 GHz band for basic internet traffic that is not time sensitive.",
      "Configure SSH."
    ],
    "correct_answers": [
      "Configure the 5 GHz band for streaming multimedia and time sensitive traffic.\nConfigure the 2.4 GHz band for basic internet traffic that is not time sensitive."
    ]
  },
  {
    "id": "s2_q109",
    "page": 109,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A company has just switched to a new ISP. The ISP has completed and checked the connection from its site to the company. However, employees at the company are not able to access the internet. What should be done or checked?",
    "options": [
      "Segment the LAN into smaller LANs and route between them.",
      "It disables an unused port.",
      "Ensure that the old default route has been removed from the company edge routers.",
      "The size of the broadcast domain is increased."
    ],
    "correct_answers": [
      "Ensure that the old default route has been removed from the company edge routers."
    ]
  },
  {
    "id": "s2_q110",
    "page": 110,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which information does a switch use to populate the MAC address table?",
    "options": [
      "It disables DTP on a non-trunking interface.",
      "the source MAC address and the incoming port",
      "The broadcast domain expands to all switches.",
      "Segment the LAN into smaller LANs and route between them."
    ],
    "correct_answers": [
      "the source MAC address and the incoming port"
    ]
  },
  {
    "id": "s2_q111",
    "page": 111,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. A network administrator is reviewing the configuration of switch S1. Which protocol has been implemented to group multiple physical ports into one logical link?",
    "options": [
      "PAgP",
      "HSRP",
      "OSPF",
      "SSH"
    ],
    "correct_answers": [
      "PAgP"
    ],
    "image": "images/set2_q111_1.png"
  },
  {
    "id": "s2_q112",
    "page": 112,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which type of static route is configured with a greater administrative distance to provide a backup route to a route learned from a dynamic routing protocol?",
    "options": [
      "WPA2 with AES",
      "Serial0/0/0",
      "floating static route",
      "authenticator"
    ],
    "correct_answers": [
      "floating static route"
    ]
  },
  {
    "id": "s2_q113",
    "page": 113,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What action takes place when a frame entering a switch has a unicast destination MAC address appearing in the MAC address table?",
    "options": [
      "Wireless clients must then have the SSID manually configured to connect to the wireless network.",
      "The switch forwards the frame out of the specified port.",
      "because VLAN 99 has not yet been created",
      "Set the WAN connection in the wireless router as a DHCP client."
    ],
    "correct_answers": [
      "The switch forwards the frame out of the specified port."
    ]
  },
  {
    "id": "s2_q114",
    "page": 114,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "The exhibit shows two PCs called PC A and PC B, two routes called R1 and R2, and two switches. PC A has the address 172.16.1.1/24 and is connected to a switch and into an interface on R1 that has the IP address 172.16.1.254. PC B has the address 172.16.2.1/24 and is connected to a switch that is connected to another interface on R1 with the IP address 172.16.2.254. The serial interface on R1 has the address 172.16.3.1 and is connected to the serial interface on R2 that has the address 172.16.3.2/24. R2 is connected to the internet cloud. Which command will create a static route on R2 in order to reach PC B?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "R2(config)# ip route 172.16.2.0 255.255.255.0 172.16.3.1"
    ],
    "image": "images/set2_q114_1.png"
  },
  {
    "id": "s2_q115",
    "page": 115,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What protocol or technology allows data to transmit over redundant switch links?",
    "options": [
      "HSRP",
      "EtherChannel",
      "::/0",
      "SSH"
    ],
    "correct_answers": [
      "EtherChannel"
    ]
  },
  {
    "id": "s2_q116",
    "page": 116,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Which three hosts will receive ARP requests from host A, assuming that port Fa0/4 on both switches is configured to carry traffic for multiple VLANs? (Choose three.)",
    "options": [
      "DTP",
      "host C\nhost D\nhost F",
      "HSRP",
      "turning on DHCP snooping"
    ],
    "correct_answers": [
      "host C\nhost D\nhost F"
    ],
    "image": "images/set2_q116_1.png"
  },
  {
    "id": "s2_q117",
    "page": 117,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. The network administrator configures both switches as displayed. However, host C is unable to ping host D and host E is unable to ping host F. What action should the administrator take to enable this communication?",
    "options": [
      "Frame forwarding decisions are based on MAC address and port mappings in the CAM table.",
      "Configure either trunk port in the dynamic desirable mode.",
      "The size of the broadcast domain is increased.",
      "Segment the LAN into smaller LANs and route between them."
    ],
    "correct_answers": [
      "Configure either trunk port in the dynamic desirable mode."
    ],
    "image": "images/set2_q117_1.png"
  },
  {
    "id": "s2_q118",
    "page": 118,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the effect of entering the shutdown configuration command on a switch?",
    "options": [
      "It disables an unused port.",
      "The switch will forward the frame out all ports except the incoming port.",
      "It enables portfast on a specific switch interface.",
      "Ensure that the old default route has been removed from the company edge routers."
    ],
    "correct_answers": [
      "It disables an unused port."
    ]
  },
  {
    "id": "s2_q119",
    "page": 119,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What would be the primary reason an attacker would launch a MAC address overflow attack?",
    "options": [
      "all PortFast-enabled ports",
      "Immediately after successful authentication against an AAA data source",
      "DAI will validate only the destination MAC addresses.",
      "so that the attacker can see frames that are destined for other hosts"
    ],
    "correct_answers": [
      "so that the attacker can see frames that are destined for other hosts"
    ]
  },
  {
    "id": "s2_q120",
    "page": 120,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "During the AAA process, when will authorization be implemented?",
    "options": [
      "The VLANs for user access ports should be different VLANs than any native VLANs used on trunk ports.",
      "PortFast is not configured on all access ports.",
      "User accounts must be configured locally on each device, which is an unscalable authentication solution.",
      "Immediately after successful authentication against an AAA data source"
    ],
    "correct_answers": [
      "Immediately after successful authentication against an AAA data source"
    ]
  },
  {
    "id": "s2_q121",
    "page": 121,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A company security policy requires that all MAC addressing be dynamically learned and added to both the MAC address table and the running configuration on each switch. Which port security configuration will accomplish this?",
    "options": [
      "Immediately after successful authentication against an AAA data source",
      "User accounts must be configured locally on each device, which is an unscalable authentication solution.",
      "PortFast is not configured on all access ports.",
      "sticky secure MAC addresses"
    ],
    "correct_answers": [
      "sticky secure MAC addresses"
    ]
  },
  {
    "id": "s2_q122",
    "page": 122,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which three Wi-Fi standards operate in the 2.4GHz range of frequencies? (Choose three.)",
    "options": [
      "802.11b\n802.11g\n802.11n",
      "Enable port security.",
      "DTP",
      "Trunk2"
    ],
    "correct_answers": [
      "802.11b\n802.11g\n802.11n"
    ]
  },
  {
    "id": "s2_q123",
    "page": 123,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "To obtain an overview of the spanning tree status of a switched network, a network engineer issues the show spanning-tree command on a switch. Which two items of information will this command display? (Choose two.)",
    "options": [
      "Configure SSH.",
      "WPA2 and AES",
      "The root bridge BID.\nThe role of the ports in all VLANs.",
      "RADIUS"
    ],
    "correct_answers": [
      "The root bridge BID.\nThe role of the ports in all VLANs."
    ]
  },
  {
    "id": "s2_q124",
    "page": 124,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Which trunk link will not forward any traffic after the root bridge election process is complete?",
    "options": [
      "HSRP",
      "SLAAC",
      "Trunk2",
      "DHCP starvation"
    ],
    "correct_answers": [
      "Trunk2"
    ],
    "image": "images/set2_q124_1.png"
  },
  {
    "id": "s2_q125",
    "page": 125,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which method of IPv6 prefix assignment relies on the prefix contained in RA messages?",
    "options": [
      "turning on DHCP snooping",
      "SLAAC",
      "WLANs",
      "wireless router"
    ],
    "correct_answers": [
      "SLAAC"
    ]
  },
  {
    "id": "s2_q126",
    "page": 126,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which two protocols are used to provide server-based AAA authentication? (Choose two.)",
    "options": [
      "TACACS+\nRADIUS",
      "EtherChannel",
      "SSH",
      "wireless router"
    ],
    "correct_answers": [
      "TACACS+\nRADIUS"
    ]
  },
  {
    "id": "s2_q127",
    "page": 127,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is configuring a WLAN. Why would the administrator disable the broadcast feature for the SSID?",
    "options": [
      "The switch replaces the old entry and uses the more current port.",
      "to reduce outsiders intercepting data or accessing the wireless network by using a well-known address range",
      "to eliminate outsiders scanning for available SSIDs in the area",
      "Create static routes to all internal networks and a default route to the internet."
    ],
    "correct_answers": [
      "to eliminate outsiders scanning for available SSIDs in the area"
    ]
  },
  {
    "id": "s2_q128",
    "page": 128,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which mitigation technique would prevent rogue servers from providing false IP configuration parameters to clients?",
    "options": [
      "::/0",
      "turning on DHCP snooping",
      "DTP",
      "GLBP"
    ],
    "correct_answers": [
      "turning on DHCP snooping"
    ]
  },
  {
    "id": "s2_q129",
    "page": 129,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator configures the port security feature on a switch. The security policy specifies that each access port should allow up to two MAC addresses. When the maximum number of MAC addresses is reached, a frame with the unknown source MAC address is dropped and a notification is sent to the syslog server. Which security violation mode should be configured for each access port?",
    "options": [
      "protect",
      "restrict",
      "disable",
      "shutdown"
    ],
    "correct_answers": [
      "restrict"
    ]
  },
  {
    "id": "s2_q130",
    "page": 130,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What protocol or technology defines a group of routers, one of them defined as active and another one as standby?",
    "options": [
      "GLBP",
      "HSRP",
      "DTP",
      "RADIUS"
    ],
    "correct_answers": [
      "HSRP"
    ]
  },
  {
    "id": "s2_q131",
    "page": 131,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. After attempting to enter the configuration that is shown in router RTA, an administrator receives an error and users on VLAN 20 report that they are unable to reach users on VLAN 30. What is causing the problem?",
    "options": [
      "RTA is using the same subnet for VLAN 20 and VLAN 30.",
      "Configure the port as an 802.1q trunk port.",
      "The allowed VLANs on the backup link were not configured correctly.",
      "Disable trunk negotiation for trunk ports and statically set nontrunk ports as access ports."
    ],
    "correct_answers": [
      "RTA is using the same subnet for VLAN 20 and VLAN 30."
    ],
    "image": "images/set2_q131_1.png"
  },
  {
    "id": "s2_q132",
    "page": 132,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which three pairs of trunking modes will establish a functional trunk link between two Cisco switches? (Choose three.)",
    "options": [
      "dynamic desirable - trunk dynamic desirable - dynamic desirable dynamic desirable - dynamic auto",
      "The VLAN that is used by PC-A is not in the list of allowed VLANs on the trunk.",
      "introducing a rogue switch and enabling trunking",
      "The encapsulation dot1Q 5 command contains the wrong VLAN."
    ],
    "correct_answers": [
      "dynamic desirable - trunk dynamic desirable - dynamic desirable dynamic desirable - dynamic auto"
    ]
  },
  {
    "id": "s2_q133",
    "page": 133,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A technician is configuring a router for a small company with multiple WLANs and doesn’t need the complexity of a dynamic routing protocol. What should be done or checked?",
    "options": [
      "to restrict access to the WLAN by authorized, authenticated users only",
      "The switch replaces the old entry and uses the more current port.",
      "Wireless clients must then have the SSID manually configured to connect to the wireless network.",
      "Create static routes to all internal networks and a default route to the internet."
    ],
    "correct_answers": [
      "Create static routes to all internal networks and a default route to the internet."
    ]
  },
  {
    "id": "s2_q134",
    "page": 134,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A company is deploying a wireless network in the distribution facility in a Boston suburb. The warehouse is quite large and it requires multiple access points to be used. Because some of the company devices still operate at 2.4GHz, the network administrator decides to deploy the 802.11g standard. Which channel assignments on the multiple access points will make sure that the wireless channels are not overlapping?",
    "options": [
      "untagged",
      "broadcast DHCPREQUEST",
      "VLAN configuration",
      "channels 1, 6, and 11"
    ],
    "correct_answers": [
      "channels 1, 6, and 11"
    ]
  },
  {
    "id": "s2_q135",
    "page": 135,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator of a small advertising company is configuring WLAN security by using the WPA2 PSK method. Which credential do office users need in order to connect their laptops to the WLAN?",
    "options": [
      "a key that matches the key on the AP",
      "Create static routes to all internal networks and a default route to the internet.",
      "to eliminate outsiders scanning for available SSIDs in the area",
      "Link types are determined automatically."
    ],
    "correct_answers": [
      "a key that matches the key on the AP"
    ]
  },
  {
    "id": "s2_q136",
    "page": 136,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. What are the possible port roles for ports A, B, C, and D in this RSTP-enabled network?",
    "options": [
      "alternate, designated, root, root",
      "when the Layer 2 switch needs to be remotely managed",
      "The size of the broadcast domain is increased.",
      "The broadcast domain expands to all switches."
    ],
    "correct_answers": [
      "alternate, designated, root, root"
    ],
    "image": "images/set2_q136_1.png"
  },
  {
    "id": "s2_q137",
    "page": 137,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Refer to the exhibit. Which static route would an IT technician enter to create a backup route to the 172.16.1.0 network that is only used if the primary RIP learned route fails?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "ip route 172.16.1.0 255.255.255.0 s0/0/0 121"
    ],
    "image": "images/set2_q137_1.png"
  },
  {
    "id": "s2_q138",
    "page": 138,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What mitigation plan is best for thwarting a DoS attack that is creating a MAC address table overflow?",
    "options": [
      "Enable port security.",
      "Place unused ports in an unused VLAN.",
      "Disable STP.",
      "Disable DTP."
    ],
    "correct_answers": [
      "Enable port security."
    ]
  },
  {
    "id": "s2_q139",
    "page": 139,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network engineer is troubleshooting a newly deployed wireless network that is using the latest 802.11 standards. When users access high bandwidth services such as streaming video, the wireless network performance is poor. To improve performance the network engineer decides to configure a 5 Ghz frequency band SSID and train users to use that SSID for streaming media services. Why might this solution improve the wireless network performance for that type of service?",
    "options": [
      "Configure SSH.",
      "The 5 GHz band has more channels and is less crowded than the 2.4 GHz band, which makes it more suited\nto streaming multimedia.",
      "enabling DHCPv6 Guard",
      "broadcast DHCPREQUEST"
    ],
    "correct_answers": [
      "The 5 GHz band has more channels and is less crowded than the 2.4 GHz band, which makes it more suited\nto streaming multimedia."
    ]
  },
  {
    "id": "s2_q140",
    "page": 140,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which DHCPv4 message will a client send to accept an IPv4 address that is offered by a DHCP server?",
    "options": [
      "broadcast DHCPREQUEST",
      "unicast DHCPREQUEST",
      "broadcast DHCPACK",
      "unicast DHCPACK"
    ],
    "correct_answers": [
      "broadcast DHCPREQUEST"
    ]
  },
  {
    "id": "s2_q141",
    "page": 141,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Which destination MAC address is used when frames are sent from the workstation to the default gateway?",
    "options": [
      "MAC address of the virtual router",
      "Ensure that the old default route has been removed from the company edge routers.",
      "STP will block one of the redundant links.",
      "Copy the running configuration to the startup configuration."
    ],
    "correct_answers": [
      "MAC address of the virtual router"
    ],
    "image": "images/set2_q141_1.png"
  },
  {
    "id": "s2_q142",
    "page": 142,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "After a host has generated an IPv6 address by using the DHCPv6 or SLAAC process, how does the host verify that the address is unique and therefore usable?",
    "options": [
      "EtherChannel",
      "Serial0/0/0",
      "The host sends an ICMPv6 neighbor solicitation message to the DHCP or SLAAC-learned address and if no\nneighbor advertisement is returned, the address is considered unique.",
      "enabling DHCPv6 Guard"
    ],
    "correct_answers": [
      "The host sends an ICMPv6 neighbor solicitation message to the DHCP or SLAAC-learned address and if no\nneighbor advertisement is returned, the address is considered unique."
    ]
  },
  {
    "id": "s2_q143",
    "page": 143,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which protocol adds security to remote connections?",
    "options": [
      "SSH",
      "FTP",
      "POP",
      "HTTP"
    ],
    "correct_answers": [
      "SSH"
    ]
  },
  {
    "id": "s2_q144",
    "page": 144,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. A network administrator is verifying the configuration of inter-VLAN routing. Users complain that PC2 cannot communicate with PC1. Based on the output, what is the possible cause of the problem?",
    "options": [
      "The encapsulation dot1Q 5 command contains the wrong VLAN.",
      "The encapsulation is misconfigured on a subinterface.",
      "Disable trunk negotiation for trunk ports and statically set nontrunk ports as access ports.",
      "It enters configuration mode for a switch virtual interface."
    ],
    "correct_answers": [
      "The encapsulation dot1Q 5 command contains the wrong VLAN."
    ],
    "image": "images/set2_q144_1.png"
  },
  {
    "id": "s2_q145",
    "page": 145,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. A network administrator is configuring inter-VLAN routing on a network. For now, only one VLAN is being used, but more will be added soon. What is the missing parameter that is shown as the highlighted question mark in the graphic?",
    "options": [
      "to facilitate group configuration and management of multiple WLANs through a WLC",
      "Users will not be able to use the WLAN.",
      "It identifies the VLAN number.",
      "a key that matches the key on the AP"
    ],
    "correct_answers": [
      "It identifies the VLAN number."
    ],
    "image": "images/set2_q145_1.png"
  },
  {
    "id": "s2_q146",
    "page": 146,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match each DHCP message type with its description.",
    "options": [
      "DHCPDISCOVER: client searches for servers. DHCPOFFER: server offers a lease. DHCPREQUEST: client\nrequests the selected lease. DHCPACK: server confirms the lease. DHCPNAK: server rejects a request.",
      "wireless router",
      "floating static route",
      "active"
    ],
    "correct_answers": [
      "DHCPDISCOVER: client searches for servers. DHCPOFFER: server offers a lease. DHCPREQUEST: client\nrequests the selected lease. DHCPACK: server confirms the lease. DHCPNAK: server rejects a request."
    ],
    "image": "images/set2_q146_1.png"
  },
  {
    "id": "s2_q147",
    "page": 147,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What network attack seeks to create a DoS for clients by preventing them from being able to obtain a DHCP lease?",
    "options": [
      "DHCP starvation",
      "untagged",
      "Serial0/0/0",
      "turning on DHCP snooping"
    ],
    "correct_answers": [
      "DHCP starvation"
    ]
  },
  {
    "id": "s2_q148",
    "page": 148,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. If the IP addresses of the default gateway router and the DNS server are correct, what is the configuration problem?",
    "options": [
      "Change the administrative distance to 120.",
      "Check the configuration of the exit interface on the new static route.",
      "The route was manually entered by an administrator.",
      "The IP address of the default gateway router is not contained in the excluded address list."
    ],
    "correct_answers": [
      "The IP address of the default gateway router is not contained in the excluded address list."
    ],
    "image": "images/set2_q148_1.png"
  },
  {
    "id": "s2_q149",
    "page": 149,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Refer to the exhibit. A network administrator has added a new subnet to the network and needs hosts on that subnet to receive IPv4 addresses from the DHCPv4 server. What two commands will allow hosts on the new subnet to receive addresses from the DHCP4 server? (Choose two.)",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "R1(config-if)# ip helper-address 10.2.0.250\nR1(config)# interface G0/0"
    ],
    "image": "images/set2_q149_1.png"
  },
  {
    "id": "s2_q150",
    "page": 150,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What protocol or technology uses source IP to destination IP as a load-balancing mechanism?",
    "options": [
      "administrative distance",
      "SLAAC",
      "Configure SSH.",
      "EtherChannel"
    ],
    "correct_answers": [
      "EtherChannel"
    ]
  },
  {
    "id": "s2_q151",
    "page": 151,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What protocol should be disabled to help mitigate VLAN attacks?",
    "options": [
      "DTP",
      "TACACS+",
      "EIGRP",
      "RADIUS"
    ],
    "correct_answers": [
      "DTP"
    ]
  },
  {
    "id": "s2_q152",
    "page": 152,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What protocol or technology requires switches to be in server mode or client mode?",
    "options": [
      "VRRP",
      "SSH",
      "VTP",
      "STP"
    ],
    "correct_answers": [
      "VTP"
    ]
  },
  {
    "id": "s2_q153",
    "page": 153,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What are two reasons a network administrator would segment a network with a Layer 2 switch? (Choose two.)",
    "options": [
      "to enhance user bandwidth\nto isolate traffic between segments",
      "2682112",
      "DHCP starvation",
      "turning on DHCP snooping"
    ],
    "correct_answers": [
      "to enhance user bandwidth\nto isolate traffic between segments"
    ]
  },
  {
    "id": "s2_q154",
    "page": 154,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "What command will enable a router to begin sending messages that allow it to configure a link-local address without using an IPv6 DHCP server?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "the ipv6 unicast-routing command"
    ]
  },
  {
    "id": "s2_q155",
    "page": 155,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is using the router-on-a-stick model to configure a switch and a router for inter-VLAN routing. What configuration should be made on the switch port that connects to the router?",
    "options": [
      "RTA is using the same subnet for VLAN 20 and VLAN 30.",
      "Configure the port as an 802.1q trunk port.",
      "The VLAN that is used by PC-A is not in the list of allowed VLANs on the trunk.",
      "It enables DAI on specific switch interfaces previously configured with DHCP snooping."
    ],
    "correct_answers": [
      "Configure the port as an 802.1q trunk port."
    ]
  },
  {
    "id": "s2_q156",
    "page": 156,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What are three techniques for mitigating VLAN attacks? (Choose three.)",
    "options": [
      "Enable trunking manually\nDisable DTP.\nSet the native VLAN to an unused VLAN.",
      "untagged",
      "rogue access point",
      "channels 1, 6, and 11"
    ],
    "correct_answers": [
      "Enable trunking manually\nDisable DTP.\nSet the native VLAN to an unused VLAN."
    ]
  },
  {
    "id": "s2_q157",
    "page": 157,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the DHCP message types to the order of the DHCPv4 process.",
    "options": [
      "1. DHCPDISCOVER. 2. DHCPOFFER. 3. DHCPREQUEST. 4. DHCPACK.",
      "The FA0/0 interface is missing the command that informs the clients to use stateful DHCPv6.",
      "It uses the MAC-address-to-IP-address binding database to validate an ARP packet.",
      "The state is not maintained by the DHCPv6 server under stateless DHCPv6 operation."
    ],
    "correct_answers": [
      "1. DHCPDISCOVER. 2. DHCPOFFER. 3. DHCPREQUEST. 4. DHCPACK."
    ],
    "image": "images/set2_q157_1.png"
  },
  {
    "id": "s2_q158",
    "page": 158,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "In which situation would a technician use the show interfaces switch command?",
    "options": [
      "Copy the running configuration to the startup configuration.",
      "alternate, designated, root, root",
      "when packets are being dropped from a particular directly attached host",
      "The switch will forward the frame out all ports except the incoming port."
    ],
    "correct_answers": [
      "when packets are being dropped from a particular directly attached host"
    ]
  },
  {
    "id": "s2_q159",
    "page": 159,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is a drawback of the local database method of securing device access that can be solved by using AAA with centralized servers?",
    "options": [
      "Immediately after successful authentication against an AAA data source",
      "User accounts must be configured locally on each device, which is an unscalable authentication solution.",
      "DAI will validate only the destination MAC addresses.",
      "The VLANs for user access ports should be different VLANs than any native VLANs used on trunk ports."
    ],
    "correct_answers": [
      "User accounts must be configured locally on each device, which is an unscalable authentication solution."
    ]
  },
  {
    "id": "s2_q160",
    "page": 160,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What action does a DHCPv4 client take if it receives more than one DHCPOFFER from multiple DHCP servers?",
    "options": [
      "It enables DHCP snooping globally on a switch.",
      "The state is not maintained by the DHCPv6 server under stateless DHCPv6 operation.",
      "It sends a DHCPREQUEST that identifies which lease offer the client is accepting.",
      "The interface is incorrect."
    ],
    "correct_answers": [
      "It sends a DHCPREQUEST that identifies which lease offer the client is accepting."
    ]
  },
  {
    "id": "s2_q161",
    "page": 161,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. The network administrator is configuring the port security feature on switch SWC. The administrator issued the command show port-security interface fa 0/2 to verify the configuration. What can be concluded from the output that is shown? (Choose three.) Switching, Routing, and Wireless Essentials ( Version 7.00) - SRWE Final Exam",
    "options": [
      "This port is currently up.\nSecurity violations will cause this port to shut down immediately.\nThe switch port mode for this interface is access mode.",
      "Enable port security.",
      "broadcast DHCPREQUEST",
      "floating static route"
    ],
    "correct_answers": [
      "This port is currently up.\nSecurity violations will cause this port to shut down immediately.\nThe switch port mode for this interface is access mode."
    ],
    "image": "images/set2_q161_1.png"
  },
  {
    "id": "s2_q162",
    "page": 162,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What method of wireless authentication is dependent on a RADIUS authentication server?",
    "options": [
      "WPA and TKIP",
      "WPA3 and AES",
      "WPA2 Enterprise",
      "WPA2 Personal"
    ],
    "correct_answers": [
      "WPA2 Enterprise"
    ]
  },
  {
    "id": "s2_q163",
    "page": 163,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator has found a user sending a double-tagged 802.1Q frame to a switch. What is the best solution to prevent this type of attack?",
    "options": [
      "User accounts must be configured locally on each device, which is an unscalable authentication solution.",
      "The VLANs for user access ports should be different VLANs than any native VLANs used on trunk ports.",
      "Immediately after successful authentication against an AAA data source",
      "an uplink port to another switch"
    ],
    "correct_answers": [
      "The VLANs for user access ports should be different VLANs than any native VLANs used on trunk ports."
    ]
  },
  {
    "id": "s2_q164",
    "page": 164,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Which two conclusions can be drawn from the output? (Choose two.)",
    "options": [
      "The EtherChannel is down.\nThe port channel ID is 2.",
      "wireless router",
      "::/0",
      "RADIUS"
    ],
    "correct_answers": [
      "The EtherChannel is down.\nThe port channel ID is 2."
    ],
    "image": "images/set2_q164_1.png"
  },
  {
    "id": "s2_q165",
    "page": 165,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Match the step number to the sequence of stages that occur during the HSRP failover process.",
    "options": [
      "DTP",
      "1. The forwarding router fails. 2. The standby router stops receiving hello messages. 3. The standby router\nassumes the forwarding role using the virtual gateway IP and MAC addresses.",
      "traps",
      "enabling DHCPv6 Guard"
    ],
    "correct_answers": [
      "1. The forwarding router fails. 2. The standby router stops receiving hello messages. 3. The standby router\nassumes the forwarding role using the virtual gateway IP and MAC addresses."
    ],
    "image": "images/set2_q165_1.png"
  },
  {
    "id": "s2_q166",
    "page": 166,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "On a Cisco 3504 WLC Summary page ( Advanced > Summary ), which tab allows a network administrator to configure a particular WLAN with a WPA2 policy?",
    "options": [
      "restrict",
      "EtherChannel",
      "STP",
      "WLANs"
    ],
    "correct_answers": [
      "WLANs"
    ]
  },
  {
    "id": "s2_q167",
    "page": 167,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "Refer to the exhibit. A network engineer is configuring IPv6 routing on the network. Which command issued on router HQ will configure a default route to the Internet to forward packets to an IPv6 destination network that is not listed in the routing table?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "ipv6 route ::/0 serial 0/1/1"
    ]
  },
  {
    "id": "s2_q168",
    "page": 168,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Users are complaining of sporadic access to the internet every afternoon. What should be done or checked?",
    "options": [
      "MAC address of the virtual router",
      "Check the statistics on the default route for oversaturation.",
      "A cable has not been attached to the port.",
      "Remove the route using the no ip route command."
    ],
    "correct_answers": [
      "Check the statistics on the default route for oversaturation."
    ]
  },
  {
    "id": "s2_q169",
    "page": 169,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What action takes place when the source MAC address of a frame entering a switch appears in the MAC address table associated with a different port?",
    "options": [
      "The switch replaces the old entry and uses the more current port.",
      "Create static routes to all internal networks and a default route to the internet.",
      "Change the destination network and mask to 0.0.0.0 0.0.0.0",
      "Source MAC: 00E0.FE91.7799 Source IP: 10.1.1.10"
    ],
    "correct_answers": [
      "The switch replaces the old entry and uses the more current port."
    ]
  },
  {
    "id": "s2_q170",
    "page": 170,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is configuring a WLAN. Why would the administrator use a WLAN controller?",
    "options": [
      "Change the destination network and mask to 0.0.0.0 0.0.0.0",
      "to facilitate group configuration and management of multiple WLANs through a WLC",
      "Link types are determined automatically.",
      "Source MAC: 00E0.FE91.7799 Source IP: 10.1.1.10"
    ],
    "correct_answers": [
      "to facilitate group configuration and management of multiple WLANs through a WLC"
    ]
  },
  {
    "id": "s2_q171",
    "page": 171,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A new Layer 3 switch is connected to a router and is being configured for interVLAN routing. What are three of the five steps required for the configuration? (Choose three.)",
    "options": [
      "CONTROLLER",
      "Case 7 (NEW):\ncreating SVI interfaces\nenabling IP routing\nassigning ports to VLANs\nCase 1:\nentering \"no switchport\" on the port connected to the router\nassigning ports to VLANs\nenabling IP routing\nCase 2:\nassigning ports to VLANs\ncreating SVI interfaces\ncreating VLANs\nCase 3:\nassigning ports to VLANs\nenabling IP routing\nentering \"no switchport\" on the port connected to the router\nCase 4:\nenabling IP routing\nassigning ports to VLANs\ncreating SVI interfaces\nCase 5:\nassigning ports to VLANs\nenabling IP routing\ncreating SVI interfaces\nCase 6:\nenabling IP routing\nentering \"no switchport\" on the port connected to the router\nassigning ports to VLANs",
      "Configure SSH.",
      "DTP"
    ],
    "correct_answers": [
      "Case 7 (NEW):\ncreating SVI interfaces\nenabling IP routing\nassigning ports to VLANs\nCase 1:\nentering \"no switchport\" on the port connected to the router\nassigning ports to VLANs\nenabling IP routing\nCase 2:\nassigning ports to VLANs\ncreating SVI interfaces\ncreating VLANs\nCase 3:\nassigning ports to VLANs\nenabling IP routing\nentering \"no switchport\" on the port connected to the router\nCase 4:\nenabling IP routing\nassigning ports to VLANs\ncreating SVI interfaces\nCase 5:\nassigning ports to VLANs\nenabling IP routing\ncreating SVI interfaces\nCase 6:\nenabling IP routing\nentering \"no switchport\" on the port connected to the router\nassigning ports to VLANs"
    ]
  },
  {
    "id": "s2_q172",
    "page": 172,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which three statements accurately describe duplex and speed settings on Cisco 2960 switches? (Choose three.)",
    "options": [
      "2682112",
      "Configure SSH.",
      "An autonegotiation failure can result in connectivity issues.\nWhen the speed is set to 1000 Mb/s, the switch ports will operate in full-duplex mode.\nThe duplex and speed settings of each switch port can be manually configured.",
      "DTP"
    ],
    "correct_answers": [
      "An autonegotiation failure can result in connectivity issues.\nWhen the speed is set to 1000 Mb/s, the switch ports will operate in full-duplex mode.\nThe duplex and speed settings of each switch port can be manually configured."
    ]
  },
  {
    "id": "s2_q173",
    "page": 173,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. A network administrator configures R1 for inter- VLAN routing between VLAN 10 and VLAN 20. However, the devices in VLAN 10 and VLAN 20 cannot communicate. Based on the configuration in the exhibit, what is a possible cause for the problem?",
    "options": [
      "Disable trunk negotiation for trunk ports and statically set nontrunk ports as access ports.",
      "It enables DAI on specific switch interfaces previously configured with DHCP snooping.",
      "The encapsulation is misconfigured on a subinterface.",
      "RTA is using the same subnet for VLAN 20 and VLAN 30."
    ],
    "correct_answers": [
      "The encapsulation is misconfigured on a subinterface."
    ],
    "image": "images/set2_q173_1.png"
  },
  {
    "id": "s2_q174",
    "page": 174,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator uses the spanning-tree portfast bpduguard default global configuration command to enable BPDU guard on a switch. However, BPDU guard is not activated on all access ports. What is the cause of the issue?",
    "options": [
      "rogue switches on a network",
      "The interface must be initially configured with the switchport mode access command.",
      "PortFast is not configured on all access ports.",
      "MAC address table overflow"
    ],
    "correct_answers": [
      "PortFast is not configured on all access ports."
    ]
  },
  {
    "id": "s2_q175",
    "page": 175,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which two types of spanning tree protocols can cause suboptimal traffic flows because they assume only one spanning-tree instance for the entire bridged network? (Choose two.)",
    "options": [
      "Enable port security.",
      "administrative distance",
      "HSRP",
      "RSTP\nSTP"
    ],
    "correct_answers": [
      "RSTP\nSTP"
    ]
  },
  {
    "id": "s2_q176",
    "page": 176,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. A network administrator is configuring the router R1 for IPv6 address assignment. Based on the partial configuration, which IPv6 global unicast address assignment scheme does the administrator intend to implement?",
    "options": [
      "enabling DHCPv6 Guard",
      "STP",
      "DTP",
      "stateful"
    ],
    "correct_answers": [
      "stateful"
    ],
    "image": "images/set2_q176_1.png"
  },
  {
    "id": "s2_q177",
    "page": 177,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A WLAN engineer deploys a WLC and five wireless APs using the CAPWAP protocol with the DTLS feature to secure the control plane of the network devices. While testing the wireless network, the WLAN engineer notices that data traffic is being exchanged between the WLC and the APs in plain-text and is not being encrypted. What is the most likely reason for this?",
    "options": [
      "enabling DHCPv6 Guard",
      "Although DTLS is enabled by default to secure the CAPWAP control channel, it is disabled by default for the\ndata channel.",
      "2682112",
      "STP"
    ],
    "correct_answers": [
      "Although DTLS is enabled by default to secure the CAPWAP control channel, it is disabled by default for the\ndata channel."
    ]
  },
  {
    "id": "s2_q178",
    "page": 178,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A new switch is to be added to an existing network in a remote office. The network administrator does not want the technicians in the remote office to be able to add new VLANs to the switch, but the switch should receive VLAN updates from the VTP domain. Which two steps must be performed to configure VTP on the new switch to meet these conditions? (Choose two.)",
    "options": [
      "turning on DHCP snooping",
      "WLANs",
      "Trunk2",
      "Configure the new switch as a VTP client.\nConfigure the existing VTP domain name on the new switch."
    ],
    "correct_answers": [
      "Configure the new switch as a VTP client.\nConfigure the existing VTP domain name on the new switch."
    ]
  },
  {
    "id": "s2_q179",
    "page": 179,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. Consider that the main power has just been restored. PC3 issues a broadcast IPv4 DHCP request. To which port will SW1 forward this request?",
    "options": [
      "The interface is incorrect.",
      "to Fa0/1, Fa0/2, and Fa0/3 only",
      "It sends a DHCPREQUEST that identifies which lease offer the client is accepting.",
      "It uses the MAC-address-to-IP-address binding database to validate an ARP packet."
    ],
    "correct_answers": [
      "to Fa0/1, Fa0/2, and Fa0/3 only"
    ],
    "image": "images/set2_q179_1.png"
  },
  {
    "id": "s2_q180",
    "page": 180,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What action takes place when the source MAC address of a frame entering a switch is not in the MAC address table?",
    "options": [
      "Configure SSH.",
      "The switch adds the MAC address and incoming port number to the table.\nCase 2:\nThe switch adds the MAC address and incoming port number to the table.",
      "wireless router",
      "2682112"
    ],
    "correct_answers": [
      "The switch adds the MAC address and incoming port number to the table.\nCase 2:\nThe switch adds the MAC address and incoming port number to the table."
    ]
  },
  {
    "id": "s2_q181",
    "page": 181,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Employees are unable to connect to servers on one of the internal networks. What should be done or checked?",
    "options": [
      "Verify that the static route to the server is present in the routing table.",
      "1. DHCPDISCOVER. 2. DHCPOFFER. 3. DHCPREQUEST. 4. DHCPACK.",
      "Use the \"show ip interface brief\" command to see if an interface is down.",
      "to Fa0/1, Fa0/2, and Fa0/3 only"
    ],
    "correct_answers": [
      "Use the \"show ip interface brief\" command to see if an interface is down."
    ]
  },
  {
    "id": "s2_q182",
    "page": 182,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the effect of entering the ip dhcp snooping configuration command on a switch?",
    "options": [
      "to Fa0/1, Fa0/2, and Fa0/3 only",
      "The ip helper-address command is missing.",
      "The state is not maintained by the DHCPv6 server under stateless DHCPv6 operation.",
      "It enables DHCP snooping globally on a switch."
    ],
    "correct_answers": [
      "It enables DHCP snooping globally on a switch."
    ]
  },
  {
    "id": "s2_q183",
    "page": 183,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "An administrator notices that large numbers of packets are being dropped on one of the branch routers. What should be done or checked?",
    "options": [
      "send the packet out interface Serial0/0/1",
      "Remove the route using the no ip route command.",
      "Check the routing table for a missing static route.",
      "Ethernet multiaccess interfaces will require fully specified static routes to avoid routing inconsistencies."
    ],
    "correct_answers": [
      "Check the routing table for a missing static route."
    ]
  },
  {
    "id": "s2_q184",
    "page": 184,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Branch users were able to access a site in the morning but have had no connectivity with the site since lunch time. What should be done or checked?",
    "options": [
      "It uses the MAC-address-to-IP-address binding database to validate an ARP packet.",
      "The VLANs for user access ports should be different VLANs than any native VLANs used on trunk ports.",
      "The switch updates the refresh timer for the entry.",
      "Verify that the static route to the server is present in the routing table."
    ],
    "correct_answers": [
      "Verify that the static route to the server is present in the routing table."
    ]
  },
  {
    "id": "s2_q185",
    "page": 185,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the effect of entering the switchport port-security configuration command on a switch?",
    "options": [
      "PortFast is not configured on all access ports.",
      "all PortFast-enabled ports",
      "It enables port security on an interface.",
      "sticky secure MAC addresses"
    ],
    "correct_answers": [
      "It enables port security on an interface."
    ]
  },
  {
    "id": "s2_q186",
    "page": 186,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is configuring a WLAN. Why would the administrator use multiple lightweight APs?",
    "options": [
      "to eliminate outsiders scanning for available SSIDs in the area",
      "Set the WAN connection in the wireless router as a DHCP client.",
      "because VLAN 99 has not yet been created",
      "to facilitate group configuration and management of multiple WLANs through a WLC"
    ],
    "correct_answers": [
      "to facilitate group configuration and management of multiple WLANs through a WLC"
    ]
  },
  {
    "id": "s2_q187",
    "page": 187,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is configuring a WLAN. Why would the administrator use RADIUS servers on the network?",
    "options": [
      "Users will not be able to use the WLAN.",
      "to restrict access to the WLAN by authorized, authenticated users only",
      "to facilitate group configuration and management of multiple WLANs through a WLC",
      "Source MAC: 00E0.FE91.7799 Source IP: 10.1.1.10"
    ],
    "correct_answers": [
      "to restrict access to the WLAN by authorized, authenticated users only"
    ]
  },
  {
    "id": "s2_q188",
    "page": 188,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the effect of entering the switchport mode access configuration command on a switch?",
    "options": [
      "when packets are being dropped from a particular directly attached host",
      "It enables portfast on a specific switch interface.",
      "Configure either trunk port in the dynamic desirable mode.",
      "It disables DTP on a non-trunking interface."
    ],
    "correct_answers": [
      "It disables DTP on a non-trunking interface."
    ]
  },
  {
    "id": "s2_q189",
    "page": 189,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator has configured a router for stateless DHCPv6 operation. However, users report that workstations are not receiving DNS server information. Which two router configuration lines should be verified to ensure that stateless DHCPv6 service is properly configured? (Choose two.)",
    "options": [
      "ipv6 dhcp pool\nThe dns-server line is included in the ipv6 dhcp pool section.\nThe ipv6 nd other-config-flag is entered for the interface that faces the LAN segment. ipv6 dhcp pool ipv6 nd\nmanaged-config-flag",
      "FE80::/10",
      "floating static route",
      "Dynamic ARP Inspection"
    ],
    "correct_answers": [
      "ipv6 dhcp pool\nThe dns-server line is included in the ipv6 dhcp pool section.\nThe ipv6 nd other-config-flag is entered for the interface that faces the LAN segment. ipv6 dhcp pool ipv6 nd\nmanaged-config-flag"
    ]
  },
  {
    "id": "s2_q190",
    "page": 190,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Refer to the exhibit. An administrator is attempting to install an IPv6 static route on router R1 to reach the network attached to router R2. After the static route command is entered, connectivity to the network is still failing. What error has been made in the static route configuration?",
    "options": [
      "The interface is incorrect.",
      "The ip helper-address command is missing.",
      "It uses the MAC-address-to-IP-address binding database to validate an ARP packet.",
      "to Fa0/1, Fa0/2, and Fa0/3 only"
    ],
    "correct_answers": [
      "The interface is incorrect."
    ],
    "image": "images/set2_q190_1.png"
  },
  {
    "id": "s2_q191",
    "page": 191,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What action takes place when a frame entering a switch has a unicast destination MAC address that is not in the MAC address table?",
    "options": [
      "the source MAC address and the incoming port",
      "The switch will forward the frame out all ports except the incoming port.",
      "SW1 floods the frame on all ports on SW1, excluding the port through which the frame entered the switch.",
      "The broadcast domain expands to all switches."
    ],
    "correct_answers": [
      "The switch will forward the frame out all ports except the incoming port."
    ]
  },
  {
    "id": "s2_q192",
    "page": 192,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the effect of entering the ip arp inspection vlan 10 configuration command on a switch?",
    "options": [
      "It enables DAI on specific switch interfaces previously configured with DHCP snooping.",
      "RTA is using the same subnet for VLAN 20 and VLAN 30.",
      "The VLAN that is used by PC-A is not in the list of allowed VLANs on the trunk.",
      "It enters configuration mode for a switch virtual interface."
    ],
    "correct_answers": [
      "It enables DAI on specific switch interfaces previously configured with DHCP snooping."
    ]
  },
  {
    "id": "s2_q193",
    "page": 193,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What protocol or technology manages trunk negotiations between switches?",
    "options": [
      "PVST+",
      "RADIUS",
      "DTP",
      "HSRP"
    ],
    "correct_answers": [
      "DTP"
    ]
  },
  {
    "id": "s2_q194",
    "page": 194,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A network administrator is configuring a WLAN. Why would the administrator apply WPA2 with AES to the WLAN?",
    "options": [
      "to provide privacy and integrity to wireless traffic by using encryption",
      "Change the destination network and mask to 0.0.0.0 0.0.0.0",
      "The switch replaces the old entry and uses the more current port.",
      "because VLAN 99 has not yet been created"
    ],
    "correct_answers": [
      "to provide privacy and integrity to wireless traffic by using encryption"
    ]
  },
  {
    "id": "s2_q195",
    "page": 195,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Users on a LAN are unable to get to a company web server but are able to get elsewhere. What should be done or checked?",
    "options": [
      "Verify that the static route to the server is present in the routing table.",
      "Remove the route using the no ip route command.",
      "The interface must be initially configured with the switchport mode access command.",
      "R1 is configured as a DHCPv4 relay agent."
    ],
    "correct_answers": [
      "Verify that the static route to the server is present in the routing table."
    ]
  },
  {
    "id": "s2_q196",
    "page": 196,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What IPv6 prefix is designed for link-local communication?",
    "options": [
      "restrict",
      "channels 1, 6, and 11",
      "VTP",
      "fe80::/10"
    ],
    "correct_answers": [
      "fe80::/10"
    ]
  },
  {
    "id": "s2_q197",
    "page": 197,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "What is the effect of entering the ip dhcp snooping limit rate 6 configuration command on a switch?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "ip dhcp snooping limit rate 6\nIt restricts the number of discovery messages, per second, to be received on the interface."
    ]
  },
  {
    "id": "s2_q198",
    "page": 198,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the effect of entering the ip arp inspection validate src-mac configuration command on a switch?",
    "options": [
      "MAC address table overflow",
      "The VLANs for user access ports should be different VLANs than any native VLANs used on trunk ports.",
      "It checks the source L2 address in the Ethernet header against the sender L2 address in the ARP body.",
      "Immediately after successful authentication against an AAA data source"
    ],
    "correct_answers": [
      "It checks the source L2 address in the Ethernet header against the sender L2 address in the ARP body."
    ]
  },
  {
    "id": "s2_q199",
    "page": 199,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What protocol or technology is a Cisco proprietary protocol that is automatically enabled on 2960 switches?",
    "options": [
      "VRRP",
      "DTP",
      "SSH",
      "RADIUS"
    ],
    "correct_answers": [
      "DTP"
    ]
  },
  {
    "id": "s2_q200",
    "page": 200,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What protocol or technology uses a standby router to assume packet- forwarding responsibility if the active router fails?",
    "options": [
      "EIGRP",
      "HSRP",
      "VRRP",
      "PAgP"
    ],
    "correct_answers": [
      "HSRP"
    ]
  },
  {
    "id": "s2_q201",
    "page": 201,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What is the effect of entering the show ip dhcp snooping binding configuration command on a switch?",
    "options": [
      "The FA0/0 interface is missing the command that informs the clients to use stateful DHCPv6.",
      "It displays the IP-to-MAC address associations for switch interfaces.",
      "It uses the MAC-address-to-IP-address binding database to validate an ARP packet.",
      "The state is not maintained by the DHCPv6 server under stateless DHCPv6 operation."
    ],
    "correct_answers": [
      "It displays the IP-to-MAC address associations for switch interfaces."
    ]
  },
  {
    "id": "s2_q202",
    "page": 202,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What action takes place when the source MAC address of a frame entering a switch is in the MAC address table?",
    "options": [
      "It disables DTP on a non-trunking interface.",
      "The switch updates the refresh timer for the entry.",
      "when the Layer 2 switch needs to be remotely managed",
      "alternate, designated, root, root"
    ],
    "correct_answers": [
      "The switch updates the refresh timer for the entry."
    ]
  },
  {
    "id": "s2_q203",
    "page": 203,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "What defines a host route on a Cisco router?",
    "options": [
      "An IPv4 static host route configuration uses a destination IP address of a specific device and a /32 subnet\nmask.",
      "administrative distance",
      "DTP",
      "traps"
    ],
    "correct_answers": [
      "An IPv4 static host route configuration uses a destination IP address of a specific device and a /32 subnet\nmask."
    ]
  },
  {
    "id": "s2_q204",
    "page": 204,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "text_input",
    "question": "What else is required when configuring an IPv6 static route using a next-hop link-local address?",
    "options": [],
    "correct_answers": [],
    "accepted_answers": [
      "interface number and type"
    ]
  },
  {
    "id": "s2_q205",
    "page": 205,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A technician is configuring a wireless network for a small business using a SOHO wireless router. Which two authentication methods are used, if the router is configured with WPA2? (Choose two.)",
    "options": [
      "personal\nenterprise",
      "SLAAC",
      "::/0",
      "WPA2 Enterprise"
    ],
    "correct_answers": [
      "personal\nenterprise"
    ]
  },
  {
    "id": "s2_q206",
    "page": 206,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which mitigation technique would prevent rogue servers from providing false IPv6 configuration parameters to clients?",
    "options": [
      "enabling DHCPv6 Guard",
      "management VLAN",
      "Serial0/0/0",
      "wireless router"
    ],
    "correct_answers": [
      "enabling DHCPv6 Guard"
    ]
  },
  {
    "id": "s2_q207",
    "page": 207,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "A PC has sent an RS message to an IPv6 router attached to the same network. Which two pieces of information will the router send to the client? (Choose two.)",
    "options": [
      "prefix length\nprefix",
      "Trunk2",
      "authenticator",
      "RADIUS"
    ],
    "correct_answers": [
      "prefix length\nprefix"
    ]
  },
  {
    "id": "s2_q208",
    "page": 208,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "While attending a conference, participants are using laptops for network connectivity. When a guest speaker attempts to connect to the network, the laptop fails to display any available wireless networks. The access point must be operating in which mode?",
    "options": [
      "active",
      "passive",
      "open",
      "mixed"
    ],
    "correct_answers": [
      "active"
    ]
  },
  {
    "id": "s2_q209",
    "page": 209,
    "category": "Set 2: CCNA 2 SRWE",
    "type": "multiple_choice",
    "question": "Which three components are combined to form a bridge ID?",
    "options": [
      "DTP",
      "broadcast DHCPREQUEST",
      "DTP",
      "extended system ID\nbridge priority\nMAC address"
    ],
    "correct_answers": [
      "extended system ID\nbridge priority\nMAC address"
    ]
  }
];
