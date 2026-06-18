export const docSections = [
  {
    id: 'gpon-basics',
    title: 'GPON Basics',
    category: 'Technology',
    icon: 'Network',
    content: `
# GPON (Gigabit Passive Optical Network) Basics

## What is GPON?
GPON (Gigabit Passive Optical Network) is a point-to-multipoint access network technology that uses passive optical splitters to enable a single feeding fiber to serve multiple customers.

## Key Specifications
- **Downstream**: 2.488 Gbps
- **Upstream**: 1.244 Gbps
- **Max Range**: 20 km logical reach
- **Split Ratio**: Up to 1:128 (typical 1:32 or 1:64)
- **Standard**: ITU-T G.984

## GPON vs EPON
| Feature | GPON | EPON |
|---------|------|------|
| Standard | ITU-T G.984 | IEEE 802.3ah |
| Downstream | 2.488 Gbps | 1.25 Gbps |
| Upstream | 1.244 Gbps | 1.25 Gbps |
| Encoding | NRZ | 8B/10B |
| Protocol | ATM/GEM | Ethernet |

## Core Components
1. **OLT (Optical Line Terminal)** - Central office equipment
2. **ODN (Optical Distribution Network)** - Passive fiber infrastructure
3. **ONU/ONT (Optical Network Unit/Terminal)** - Customer premises equipment
4. **Optical Splitter** - Passive 1:N splitting device

## GPON Architecture
OLT → Feeder Fiber → Splitter → Distribution Fiber → ONU/ONT

## Wavelengths
- **Downstream (OLT→ONU)**: 1490 nm
- **Upstream (ONU→OLT)**: 1310 nm
- **Optional Video**: 1550 nm (RF overlay)
    `,
  },
  {
    id: 'olt-concepts',
    title: 'OLT Concepts',
    category: 'Hardware',
    icon: 'Server',
    content: `
# OLT (Optical Line Terminal) Concepts

## What is an OLT?
The OLT is the service-provider endpoint of a passive optical network. It converts the standard signals used by the service provider to the frequency and framing used by the passive optical network.

## OLT Key Functions
- **PON Management**: Controls up to 128 ONUs per PON port
- **Traffic Management**: QoS, bandwidth allocation, DBA
- **ONU Authentication**: Serial number or MAC-based
- **Fault Detection**: LOS, dying gasp monitoring
- **VLAN Management**: Service isolation

## Important OLT Parameters
- **PON Port Count**: Typically 4, 8, 16 ports per line card
- **Uplink Capacity**: 10G/100G Ethernet uplinks
- **DBA (Dynamic Bandwidth Allocation)**: Upstream bandwidth scheduling
- **T-CONT**: Transmission container for upstream data

## T-CONT Types
| Type | Description | Use Case |
|------|-------------|----------|
| Type 1 | Fixed | TDM, voice |
| Type 2 | Assured | Video |
| Type 3 | Non-assured+Assured | Mixed traffic |
| Type 4 | Best-effort | Data |
| Type 5 | Mixed | General ISP |

## ONU Registration Process
1. OLT detects new ONU serial number
2. Ranging process determines distance
3. OLT assigns ONU-ID
4. Authentication check (SN/MAC/password)
5. ONU configuration download
6. Service activation
    `,
  },
  {
    id: 'onu-concepts',
    title: 'ONU/ONT Concepts',
    category: 'Hardware',
    icon: 'Wifi',
    content: `
# ONU/ONT (Optical Network Unit/Terminal)

## Definition
- **ONU**: Optical Network Unit - Located at or near customer premises
- **ONT**: Optical Network Terminal - Full customer premises equipment

## ONU States
| State | Description |
|-------|-------------|
| Discovered | OLT detected ONU, not yet registered |
| Authorized | ONU registered and authenticated |
| Online | ONU operational, services active |
| Offline | ONU disconnected or powered off |
| LOS | Loss of Signal - fiber issue |
| Dying Gasp | ONU sending last signal before power loss |

## Optical Power Levels
- **Normal Rx Power**: -15 to -27 dBm
- **Normal Tx Power**: +1 to +5 dBm
- **LOS Threshold**: Below -28 dBm typically
- **Overload**: Above -7 dBm

## ONU Identification
- **Serial Number (SN)**: 8-byte unique identifier (e.g., CDATA00A1B2C3)
- **MAC Address**: 6-byte Ethernet address
- **LOID**: Logical ID (username-style login)

## Common ONU Issues
1. **LOS (Loss of Signal)**: Fiber cut, dirty connector, splitter fault
2. **Dying Gasp**: Power failure at ONU site
3. **Rogue ONU**: ONU sending during wrong timeslot
4. **High BER**: Bit error rate - dirty/damaged fiber
5. **Optical Overload**: ONU too close to OLT
    `,
  },
  {
    id: 'vlan-concepts',
    title: 'VLAN Concepts',
    category: 'Networking',
    icon: 'Layers',
    content: `
# VLAN Configuration in GPON Networks

## VLAN Types in ISP Networks
- **Service VLAN (S-VLAN)**: Provider-level VLAN, outer tag
- **Customer VLAN (C-VLAN)**: Customer-level VLAN, inner tag
- **Management VLAN**: ONU/OLT management traffic

## VLAN Modes for ONU Ports
| Mode | Description |
|------|-------------|
| Access | Single untagged VLAN |
| Trunk | Multiple tagged VLANs |
| Hybrid | Mix of tagged and untagged |
| Transparent | Pass through all VLANs |

## Double Tagging (QinQ)
- Inner tag = C-VLAN (customer)
- Outer tag = S-VLAN (service provider)
- Ethertype = 0x88A8 (802.1ad)

## Common VLAN Ranges
- **Management**: 1-99
- **Internet PPPoE**: 100-499
- **IPTV**: 500-699
- **VoIP**: 700-799
- **Business**: 800-999

## VLAN Translation
ONU Port → C-VLAN → OLT VLAN Translation → S-VLAN → Uplink
    `,
  },
  {
    id: 'pppoe-concepts',
    title: 'PPPoE Concepts',
    category: 'Protocols',
    icon: 'Link',
    content: `
# PPPoE (Point-to-Point Protocol over Ethernet)

## What is PPPoE?
PPPoE is a network protocol for encapsulating PPP frames inside Ethernet frames, widely used by ISPs to manage subscriber authentication and access.

## PPPoE Session Flow
1. **Discovery Phase**:
   - Client sends PADI (PPPoE Active Discovery Initiation)
   - Server responds with PADO (PPPoE Active Discovery Offer)
   - Client sends PADR (PPPoE Active Discovery Request)
   - Server sends PADS (PPPoE Active Discovery Session-confirmation)

2. **Session Phase**:
   - LCP (Link Control Protocol) negotiation
   - Authentication (PAP or CHAP)
   - IPCP (IP Control Protocol) - IP address assignment
   - Data transfer

3. **Termination**:
   - PADT (PPPoE Active Discovery Terminate)

## Authentication Methods
- **PAP**: Password Authentication Protocol (cleartext)
- **CHAP**: Challenge Handshake Authentication Protocol (hash)
- **MS-CHAP**: Microsoft CHAP (Windows clients)

## Common PPPoE Issues
| Issue | Cause | Solution |
|-------|-------|---------|
| No PADO received | OLT VLAN mismatch | Check VLAN config |
| Auth failure | Wrong credentials | Verify username/password |
| IP not assigned | RADIUS timeout | Check RADIUS server |
| Disconnects | MTU/MRU issue | Set MTU 1480 |
    `,
  },
  {
    id: 'troubleshooting-los',
    title: 'LOS Troubleshooting',
    category: 'Troubleshooting',
    icon: 'AlertTriangle',
    content: `
# LOS (Loss of Signal) Troubleshooting Guide

## What is LOS?
Loss of Signal occurs when the OLT stops receiving optical signal from the ONU. This is a layer-1 (physical) issue.

## Diagnostic Steps

### Step 1: Identify Affected ONU
\`\`\`
show onu los                    # VSOL
show pon onu state | include los  # BDCOM
show gpon onu state | grep LOS   # C-DATA
\`\`\`

### Step 2: Check Optical Power
\`\`\`
show onu optical {onu_id}
# Expected: RxPower -15 to -27 dBm
# LOS if: below -28 dBm or no reading
\`\`\`

### Step 3: Physical Inspection Checklist
- [ ] Check fiber at ONU - clean connector
- [ ] Check all splitter connections
- [ ] Check feeder fiber from OLT
- [ ] Use OTDR to locate fiber break
- [ ] Check for physical damage on fiber route

## Common LOS Causes
| Cause | Probability | Solution |
|-------|-------------|---------|
| Dirty connector | 40% | Clean with IPA |
| Fiber bend/kink | 25% | Replace damaged section |
| Splitter fault | 15% | Replace splitter |
| ONU hardware fail | 10% | Replace ONU |
| Connector damage | 10% | Re-terminate |

## Optical Power Reference
- **-14 dBm or better**: Excellent
- **-15 to -20 dBm**: Good  
- **-21 to -25 dBm**: Acceptable
- **-26 to -27 dBm**: Marginal (monitor)
- **Below -28 dBm**: LOS threshold
    `,
  },
  {
    id: 'dying-gasp',
    title: 'Dying Gasp Troubleshooting',
    category: 'Troubleshooting',
    icon: 'Zap',
    content: `
# Dying Gasp Troubleshooting Guide

## What is Dying Gasp?
Dying Gasp is an ONU-generated alarm sent to the OLT when the ONU detects loss of power. It's the ONU's "last message" before powering off.

## Dying Gasp vs LOS
| Event | Cause | Recovery |
|-------|-------|---------|
| Dying Gasp | Power failure at ONU | Wait for power restore |
| LOS | Fiber/optical issue | Physical investigation needed |

## Detection Commands
\`\`\`
show onu dying-gasp         # VSOL
show onu event dying-gasp   # BDCOM
display ont alarm current   # C-DATA/ECOM
\`\`\`

## Troubleshooting Steps
1. Confirm dying gasp event in OLT logs
2. Contact customer - is power available?
3. Check for local power outages (utility map)
4. If power OK → possible ONU hardware failure
5. If power issue → wait or dispatch field engineer

## Prevention
- Install UPS at customer premises
- Monitor power events with SNMP traps
- Use dying gasp history for SLA reporting
    `,
  },
  {
    id: 'fiber-troubleshooting',
    title: 'Fiber Troubleshooting',
    category: 'Troubleshooting',
    icon: 'Cable',
    content: `
# Fiber Optic Troubleshooting

## Visual Inspection
1. Use visual fault locator (VFL/red laser)
2. Check all visible connectors
3. Inspect for physical damage
4. Check bend radius (min 30mm)

## OTDR Testing
- Launch cable: 50-100m to avoid dead zone
- Set correct fiber type (SM/MM)
- Set wavelength: 1310nm or 1550nm
- Record events: connectors, splices, bends

## Acceptable Loss Levels
| Component | Acceptable Loss |
|-----------|----------------|
| Connector (SC/APC) | < 0.3 dB |
| Fusion splice | < 0.1 dB |
| 1:2 splitter | ~3.5 dB |
| 1:4 splitter | ~7 dB |
| 1:8 splitter | ~10.5 dB |
| 1:16 splitter | ~13.5 dB |
| 1:32 splitter | ~16.5 dB |
| Per km (SM fiber) | ~0.35 dB |

## End-to-End Loss Budget
OLT Tx Power - ONU Rx Sensitivity = Available Loss Budget
Typical: 3 dBm - (-28 dBm) = 31 dB budget

## Common Issues
- **High insertion loss**: Dirty/damaged connector
- **Return loss**: Mismatched fiber types
- **Reflections**: Air gap in connector
- **Intermittent**: Loose connection, micro-bend
    `,
  },
  {
    id: 'mikrotik-basics',
    title: 'MikroTik Basics',
    category: 'MikroTik',
    icon: 'Router',
    content: `
# MikroTik Router Basics for ISPs

## RouterOS Essentials
- **Winbox**: GUI management tool
- **WebFig**: Web-based GUI
- **SSH/Telnet**: CLI access
- **API**: Programmatic access

## ISP Use Cases
1. **PPPoE Server**: Subscriber authentication
2. **DHCP Server**: IP address management
3. **Bandwidth Management**: Queue trees
4. **Routing**: BGP, OSPF, static
5. **Firewall**: Traffic filtering, NAT
6. **Monitoring**: SNMP, logging

## Key Configuration Areas
\`\`\`
/ip address          - IP address management
/ip route            - Routing table
/ip firewall         - Firewall rules
/ip dhcp-server      - DHCP services
/ppp                 - PPPoE/PPTP/L2TP
/queue               - Bandwidth queues
/interface           - Network interfaces
/routing             - Dynamic routing
\`\`\`

## Quick Diagnostics
\`\`\`
/ping 8.8.8.8                    - Test connectivity
/tool traceroute 8.8.8.8         - Trace path
/interface monitor-traffic eth1  - Live traffic
/ip arp print                    - ARP table
/log print                       - System logs
\`\`\`

## Performance Tips
- Use FastTrack for established connections
- Enable hardware offloading on switch ports
- Use CRS (Cloud Router Switch) for high throughput
- Monitor CPU usage during peak hours
    `,
  },
];
