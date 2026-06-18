export interface Command {
  id: string;
  name: string;
  purpose: string;
  vendor: string;
  category: string;
  command: string;
  tags: string[];
  exampleOutput?: string;
  notes?: string;
}

export const commandCategories = [
  'ONU Commands',
  'PON Commands',
  'MAC Commands',
  'VLAN Commands',
  'Troubleshooting',
  'Monitoring',
  'Configuration',
  'Security',
  'System',
  'Backup',
  'Restore',
  'PPPoE',
  'DHCP',
  'IGMP',
  'QoS',
];

export const vendors = ['VSOL', 'BDCOM', 'C-DATA', 'ECOM', 'HSGQ', 'DBC', 'CoreLink'];

// ===================== VSOL COMMANDS =====================
const vsolCommands: Command[] = [
  // ONU Commands
  { id: 'vsol-001', name: 'Show All ONU', purpose: 'Display all ONUs registered on the OLT', vendor: 'VSOL', category: 'ONU Commands', command: 'show onu all', tags: ['onu', 'status', 'list'], exampleOutput: 'ONU ID  MAC Address      State    PON Port\n1/1/1   AA:BB:CC:DD:EE:01 Online  PON1/1\n1/1/2   AA:BB:CC:DD:EE:02 Offline PON1/1' },
  { id: 'vsol-002', name: 'Show ONU Status', purpose: 'Check operational status of a specific ONU', vendor: 'VSOL', category: 'ONU Commands', command: 'show onu status {onu_id}', tags: ['onu', 'status'], exampleOutput: 'ONU 1/1/5: State=Online, RxPower=-18.5dBm, TxPower=2.3dBm' },
  { id: 'vsol-003', name: 'ONU Optical Info', purpose: 'Display optical power levels for ONU', vendor: 'VSOL', category: 'ONU Commands', command: 'show onu optical {onu_id}', tags: ['optical', 'power', 'dbm'], exampleOutput: 'RxPower: -18.5 dBm\nTxPower: 2.3 dBm\nTemperature: 45°C' },
  { id: 'vsol-004', name: 'Delete ONU', purpose: 'Remove ONU from OLT configuration', vendor: 'VSOL', category: 'ONU Commands', command: 'onu delete {onu_id}', tags: ['onu', 'delete', 'remove'] },
  { id: 'vsol-005', name: 'Reboot ONU', purpose: 'Remotely reboot an ONU device', vendor: 'VSOL', category: 'ONU Commands', command: 'onu reboot {onu_id}', tags: ['onu', 'reboot', 'restart'] },
  { id: 'vsol-006', name: 'ONU Deregister', purpose: 'Deregister ONU from PON port - removes provisioning but keeps record', vendor: 'VSOL', category: 'ONU Commands', command: 'onu deregister {onu_id}', tags: ['onu', 'deregister', 'deprovision'], exampleOutput: 'ONU 1/1/5 deregistered from PON 1/1', notes: 'Different from delete - deregister removes service but keeps the ONU record' },
  { id: 'vsol-007', name: 'ONU Register', purpose: 'Register/authorize a new ONU on PON port', vendor: 'VSOL', category: 'ONU Commands', command: 'onu authorize {onu_id} sn {serial_number}', tags: ['authorize', 'register', 'provision'] },
  { id: 'vsol-008', name: 'Show ONU by PON', purpose: 'Display all ONUs on a specific PON port', vendor: 'VSOL', category: 'ONU Commands', command: 'show onu pon {pon_id}', tags: ['onu', 'pon', 'list'] },
  { id: 'vsol-009', name: 'ONU Detail Info', purpose: 'Show detailed ONU information including version and capabilities', vendor: 'VSOL', category: 'ONU Commands', command: 'show onu detail {onu_id}', tags: ['onu', 'detail', 'info'] },
  { id: 'vsol-010', name: 'ONU Running Config', purpose: 'Display ONU running configuration', vendor: 'VSOL', category: 'ONU Commands', command: 'show onu running-config {onu_id}', tags: ['onu', 'config', 'running'] },
  // PON Commands
  { id: 'vsol-011', name: 'Show PON Info', purpose: 'Display PON port information', vendor: 'VSOL', category: 'PON Commands', command: 'show pon-port {pon_id}', tags: ['pon', 'port', 'info'], exampleOutput: 'PON 1/1: Admin=Up, ONU Count=32, Power=Active' },
  { id: 'vsol-012', name: 'PON Port Status', purpose: 'Display all PON port statuses', vendor: 'VSOL', category: 'PON Commands', command: 'show pon-port status all', tags: ['pon', 'status', 'all'] },
  { id: 'vsol-013', name: 'PON Port Enable', purpose: 'Enable a PON port', vendor: 'VSOL', category: 'PON Commands', command: 'pon-port enable {pon_id}', tags: ['pon', 'enable'] },
  { id: 'vsol-014', name: 'PON Port Disable', purpose: 'Disable a PON port', vendor: 'VSOL', category: 'PON Commands', command: 'pon-port disable {pon_id}', tags: ['pon', 'disable'] },
  { id: 'vsol-015', name: 'PON ONU Count', purpose: 'Show number of ONUs on each PON port', vendor: 'VSOL', category: 'PON Commands', command: 'show pon-port onu-count', tags: ['pon', 'count', 'onu'] },
  { id: 'vsol-016', name: 'PON Deregister All ONU', purpose: 'Deregister all ONUs on a PON port', vendor: 'VSOL', category: 'PON Commands', command: 'pon-port deregister-all {pon_id}', tags: ['pon', 'deregister', 'batch', 'onu'] },
  // MAC Commands
  { id: 'vsol-017', name: 'Show MAC Address', purpose: 'Find MAC address on OLT', vendor: 'VSOL', category: 'MAC Commands', command: 'show mac address {mac_address}', tags: ['mac', 'search', 'locate'] },
  { id: 'vsol-018', name: 'Show MAC Table', purpose: 'Display full MAC address table', vendor: 'VSOL', category: 'MAC Commands', command: 'show mac table', tags: ['mac', 'table'] },
  { id: 'vsol-019', name: 'MAC by ONU', purpose: 'Show MAC addresses learned on a specific ONU', vendor: 'VSOL', category: 'MAC Commands', command: 'show mac onu {onu_id}', tags: ['mac', 'onu'] },
  { id: 'vsol-020', name: 'MAC Flush', purpose: 'Clear dynamic MAC entries', vendor: 'VSOL', category: 'MAC Commands', command: 'clear mac table dynamic', tags: ['mac', 'flush', 'clear'] },
  // VLAN Commands
  { id: 'vsol-021', name: 'Show VLAN', purpose: 'Display VLAN configuration', vendor: 'VSOL', category: 'VLAN Commands', command: 'show vlan {vlan_id}', tags: ['vlan', 'config'] },
  { id: 'vsol-022', name: 'Show VLAN All', purpose: 'Display all VLANs', vendor: 'VSOL', category: 'VLAN Commands', command: 'show vlan all', tags: ['vlan', 'all'] },
  { id: 'vsol-023', name: 'Create VLAN', purpose: 'Create a new VLAN', vendor: 'VSOL', category: 'VLAN Commands', command: 'vlan create {vlan_id} name {vlan_name}', tags: ['vlan', 'create'] },
  { id: 'vsol-024', name: 'Delete VLAN', purpose: 'Remove a VLAN', vendor: 'VSOL', category: 'VLAN Commands', command: 'vlan delete {vlan_id}', tags: ['vlan', 'delete'] },
  { id: 'vsol-025', name: 'ONU VLAN Config', purpose: 'Configure VLAN on ONU port', vendor: 'VSOL', category: 'VLAN Commands', command: 'onu vlan set {onu_id} vlan {vlan_id} mode {tag|untag}', tags: ['vlan', 'onu', 'config'] },
  // Troubleshooting
  { id: 'vsol-026', name: 'LOS ONU List', purpose: 'Show ONU with Loss of Signal', vendor: 'VSOL', category: 'Troubleshooting', command: 'show onu los', tags: ['los', 'troubleshoot', 'signal'] },
  { id: 'vsol-027', name: 'Dying Gasp List', purpose: 'Show ONU with dying gasp event', vendor: 'VSOL', category: 'Troubleshooting', command: 'show onu dying-gasp', tags: ['dying-gasp', 'power', 'troubleshoot'] },
  { id: 'vsol-028', name: 'ONU Alarm History', purpose: 'Show alarm history for an ONU', vendor: 'VSOL', category: 'Troubleshooting', command: 'show onu alarm-history {onu_id}', tags: ['alarm', 'history', 'troubleshoot'] },
  { id: 'vsol-029', name: 'PON Alarm List', purpose: 'Show all PON port alarms', vendor: 'VSOL', category: 'Troubleshooting', command: 'show pon-port alarm all', tags: ['pon', 'alarm'] },
  { id: 'vsol-030', name: 'ONU FEC Errors', purpose: 'Check forward error correction stats on ONU', vendor: 'VSOL', category: 'Troubleshooting', command: 'show onu fec-error {onu_id}', tags: ['fec', 'error', 'onu'] },
  // Monitoring
  { id: 'vsol-031', name: 'Show CPU Usage', purpose: 'Display CPU utilization', vendor: 'VSOL', category: 'Monitoring', command: 'show cpu usage', tags: ['cpu', 'performance'] },
  { id: 'vsol-032', name: 'Show Memory', purpose: 'Display memory utilization', vendor: 'VSOL', category: 'Monitoring', command: 'show memory usage', tags: ['memory', 'performance'] },
  { id: 'vsol-033', name: 'ONU Traffic Stats', purpose: 'Show ONU traffic counters', vendor: 'VSOL', category: 'Monitoring', command: 'show onu traffic {onu_id}', tags: ['traffic', 'onu', 'statistics'] },
  { id: 'vsol-034', name: 'PON Traffic Stats', purpose: 'Display PON port traffic statistics', vendor: 'VSOL', category: 'Monitoring', command: 'show pon-port traffic {pon_id}', tags: ['traffic', 'pon', 'statistics'] },
  { id: 'vsol-035', name: 'Real-time Monitoring', purpose: 'Enable real-time interface monitoring', vendor: 'VSOL', category: 'Monitoring', command: 'monitor interface {pon_id} interval 5', tags: ['monitor', 'realtime'] },
  // Configuration
  { id: 'vsol-036', name: 'ONU Bandwidth Profile', purpose: 'Configure ONU bandwidth profile', vendor: 'VSOL', category: 'Configuration', command: 'onu bandwidth-profile {onu_id} downstream {down_mbps} upstream {up_mbps}', tags: ['bandwidth', 'profile', 'qos'] },
  { id: 'vsol-037', name: 'Set ONU Description', purpose: 'Set description for an ONU', vendor: 'VSOL', category: 'Configuration', command: 'onu description {onu_id} {description}', tags: ['description', 'onu'] },
  { id: 'vsol-038', name: 'ONT Port Enable', purpose: 'Enable a specific port on ONU', vendor: 'VSOL', category: 'Configuration', command: 'onu port enable {onu_id} port {port_id}', tags: ['port', 'enable'] },
  { id: 'vsol-039', name: 'ONT Port Disable', purpose: 'Disable a specific port on ONU', vendor: 'VSOL', category: 'Configuration', command: 'onu port disable {onu_id} port {port_id}', tags: ['port', 'disable'] },
  // System
  { id: 'vsol-040', name: 'System Info', purpose: 'Display system information', vendor: 'VSOL', category: 'System', command: 'show system information', tags: ['system', 'info'], exampleOutput: 'Hostname: VSOL-OLT-01\nUptime: 45 days\nCPU: 23%\nMemory: 68%' },
  { id: 'vsol-041', name: 'System Version', purpose: 'Display firmware version', vendor: 'VSOL', category: 'System', command: 'show version', tags: ['version', 'firmware'] },
  { id: 'vsol-042', name: 'System Uptime', purpose: 'Display system uptime', vendor: 'VSOL', category: 'System', command: 'show system uptime', tags: ['uptime', 'system'] },
  { id: 'vsol-043', name: 'Set System Name', purpose: 'Configure OLT hostname', vendor: 'VSOL', category: 'System', command: 'system name {hostname}', tags: ['hostname', 'system'] },
  { id: 'vsol-044', name: 'Show Running Config', purpose: 'Display current running configuration', vendor: 'VSOL', category: 'System', command: 'show running-config', tags: ['config', 'running'] },
  { id: 'vsol-045', name: 'Show Startup Config', purpose: 'Display startup configuration', vendor: 'VSOL', category: 'System', command: 'show startup-config', tags: ['config', 'startup'] },
  // PPPoE
  { id: 'vsol-046', name: 'Show PPPoE Sessions', purpose: 'Display active PPPoE sessions via ONU', vendor: 'VSOL', category: 'PPPoE', command: 'show pppoe session onu {onu_id}', tags: ['pppoe', 'session'] },
  { id: 'vsol-047', name: 'PPPoE Disconnect', purpose: 'Disconnect a PPPoE session on ONU', vendor: 'VSOL', category: 'PPPoE', command: 'pppoe disconnect onu {onu_id}', tags: ['pppoe', 'disconnect'] },
  // DHCP
  { id: 'vsol-048', name: 'Show DHCP Leases ONU', purpose: 'Display DHCP leases for an ONU', vendor: 'VSOL', category: 'DHCP', command: 'show dhcp lease onu {onu_id}', tags: ['dhcp', 'lease', 'onu'] },
  { id: 'vsol-049', name: 'DHCP Release', purpose: 'Release DHCP lease on ONU', vendor: 'VSOL', category: 'DHCP', command: 'dhcp release onu {onu_id} ip {ip_address}', tags: ['dhcp', 'release'] },
  // Backup / Restore
  { id: 'vsol-050', name: 'Backup Config', purpose: 'Backup OLT configuration', vendor: 'VSOL', category: 'Backup', command: 'copy running-config tftp://{server}/{filename}', tags: ['backup', 'config', 'save'] },
  { id: 'vsol-051', name: 'Restore Config', purpose: 'Restore OLT configuration from TFTP', vendor: 'VSOL', category: 'Restore', command: 'copy tftp://{server}/{filename} startup-config', tags: ['restore', 'config', 'tftp'] },
  { id: 'vsol-052', name: 'Save Config', purpose: 'Save running config to startup', vendor: 'VSOL', category: 'Backup', command: 'write memory', tags: ['save', 'config'] },
  { id: 'vsol-053', name: 'ONU Firmware Upgrade', purpose: 'Upgrade ONU firmware', vendor: 'VSOL', category: 'Configuration', command: 'onu firmware upgrade {onu_id} version {version}', tags: ['firmware', 'upgrade', 'onu'] },
  // IGMP
  { id: 'vsol-054', name: 'IGMP Groups', purpose: 'Show IGMP multicast groups', vendor: 'VSOL', category: 'IGMP', command: 'show igmp group', tags: ['igmp', 'multicast'] },
  { id: 'vsol-055', name: 'IGMP Profile', purpose: 'Display IGMP profile configuration', vendor: 'VSOL', category: 'IGMP', command: 'show igmp profile', tags: ['igmp', 'profile'] },
  // QoS
  { id: 'vsol-056', name: 'QoS Profiles', purpose: 'Show QoS service profiles', vendor: 'VSOL', category: 'QoS', command: 'show qos profile', tags: ['qos', 'profile'] },
  { id: 'vsol-057', name: 'Set ONU QoS', purpose: 'Apply QoS profile to ONU', vendor: 'VSOL', category: 'QoS', command: 'onu qos-profile {onu_id} profile {profile_name}', tags: ['qos', 'onu'] },
];

// ===================== BDCOM COMMANDS =====================
const bdcomCommands: Command[] = [
  // ONU Commands
  { id: 'bdcom-001', name: 'Show ONU Info', purpose: 'Display ONU information on BDCOM OLT', vendor: 'BDCOM', category: 'ONU Commands', command: 'show pon onu information interface epon {onu_id}', tags: ['onu', 'info', 'epon'], exampleOutput: 'ONU MAC: AA:BB:CC:DD:EE:FF\nDistance: 4.5km\nState: Authorized' },
  { id: 'bdcom-002', name: 'ONU Optical Power', purpose: 'Check ONU optical signal level', vendor: 'BDCOM', category: 'ONU Commands', command: 'show pon onu optical-info interface epon {onu_id}', tags: ['optical', 'power', 'signal'] },
  { id: 'bdcom-003', name: 'Delete ONU', purpose: 'Remove ONU from BDCOM OLT', vendor: 'BDCOM', category: 'ONU Commands', command: 'no pon-onu-mng epon {onu_id}', tags: ['delete', 'remove', 'onu'] },
  { id: 'bdcom-004', name: 'ONU Deregister', purpose: 'Deregister ONU from PON port on BDCOM', vendor: 'BDCOM', category: 'ONU Commands', command: 'no pon-onu-auth epon {onu_id}', tags: ['deregister', 'deprovision', 'onu'], notes: 'Removes ONU authorization but keeps record' },
  { id: 'bdcom-005', name: 'ONU Register', purpose: 'Register/authorize new ONU on BDCOM', vendor: 'BDCOM', category: 'ONU Commands', command: 'pon-onu-auth epon {pon_port} mac {mac_address}', tags: ['register', 'authorize', 'onu'] },
  { id: 'bdcom-006', name: 'Reboot ONU', purpose: 'Remotely reboot ONU', vendor: 'BDCOM', category: 'ONU Commands', command: 'pon-onu-reboot epon {onu_id}', tags: ['reboot', 'restart', 'onu'] },
  { id: 'bdcom-007', name: 'Show ONU by PON', purpose: 'List all ONUs on a PON port', vendor: 'BDCOM', category: 'ONU Commands', command: 'show pon onu interface epon {pon_port}', tags: ['onu', 'pon', 'list'] },
  { id: 'bdcom-008', name: 'ONU Status All', purpose: 'Show all ONU statuses', vendor: 'BDCOM', category: 'ONU Commands', command: 'show pon onu status all', tags: ['onu', 'status', 'all'] },
  // PON Commands
  { id: 'bdcom-009', name: 'PON Port Status', purpose: 'Check PON port operational status', vendor: 'BDCOM', category: 'PON Commands', command: 'show interface epon {pon_port}', tags: ['pon', 'status', 'interface'] },
  { id: 'bdcom-010', name: 'PON Port Enable', purpose: 'Enable a PON port', vendor: 'BDCOM', category: 'PON Commands', command: 'interface epon {pon_port}\n no shutdown', tags: ['pon', 'enable'] },
  { id: 'bdcom-011', name: 'PON Port Disable', purpose: 'Disable a PON port', vendor: 'BDCOM', category: 'PON Commands', command: 'interface epon {pon_port}\n shutdown', tags: ['pon', 'disable'] },
  { id: 'bdcom-012', name: 'PON ONU Count', purpose: 'Show ONU count per PON', vendor: 'BDCOM', category: 'PON Commands', command: 'show pon onu-count', tags: ['pon', 'count'] },
  { id: 'bdcom-013', name: 'PON Deregister All ONU', purpose: 'Deregister all ONUs on a PON port', vendor: 'BDCOM', category: 'PON Commands', command: 'no pon-onu-auth epon {pon_port} all', tags: ['pon', 'deregister', 'batch'] },
  // MAC Commands
  { id: 'bdcom-014', name: 'Show MAC Table', purpose: 'Display MAC address table', vendor: 'BDCOM', category: 'MAC Commands', command: 'show mac-address-table dynamic', tags: ['mac', 'table', 'dynamic'] },
  { id: 'bdcom-015', name: 'MAC by ONU', purpose: 'Show MAC addresses on specific ONU', vendor: 'BDCOM', category: 'MAC Commands', command: 'show mac-address-table interface epon {onu_id}', tags: ['mac', 'onu'] },
  { id: 'bdcom-016', name: 'MAC Search', purpose: 'Search for specific MAC address', vendor: 'BDCOM', category: 'MAC Commands', command: 'show mac-address-table address {mac_address}', tags: ['mac', 'search'] },
  { id: 'bdcom-017', name: 'MAC Flush', purpose: 'Clear dynamic MAC entries', vendor: 'BDCOM', category: 'MAC Commands', command: 'clear mac-address-table dynamic', tags: ['mac', 'flush'] },
  // VLAN Commands
  { id: 'bdcom-018', name: 'Show VLAN Config', purpose: 'Display VLAN configuration', vendor: 'BDCOM', category: 'VLAN Commands', command: 'show vlan id {vlan_id}', tags: ['vlan', 'config'] },
  { id: 'bdcom-019', name: 'Show All VLANs', purpose: 'Display all VLANs', vendor: 'BDCOM', category: 'VLAN Commands', command: 'show vlan all', tags: ['vlan', 'all'] },
  { id: 'bdcom-020', name: 'Create VLAN', purpose: 'Create a new VLAN', vendor: 'BDCOM', category: 'VLAN Commands', command: 'vlan {vlan_id}\n name {vlan_name}', tags: ['vlan', 'create'] },
  { id: 'bdcom-021', name: 'Delete VLAN', purpose: 'Remove a VLAN', vendor: 'BDCOM', category: 'VLAN Commands', command: 'no vlan {vlan_id}', tags: ['vlan', 'delete'] },
  { id: 'bdcom-022', name: 'ONU VLAN Config', purpose: 'Set VLAN on ONU port', vendor: 'BDCOM', category: 'VLAN Commands', command: 'pon-onu-mng epon {onu_id}\n switchport mode access\n switchport access vlan {vlan_id}', tags: ['vlan', 'onu', 'config'] },
  // Troubleshooting
  { id: 'bdcom-023', name: 'LOS Detection', purpose: 'Show ONU with loss of signal', vendor: 'BDCOM', category: 'Troubleshooting', command: 'show pon onu state interface epon {pon_port} | include los', tags: ['los', 'signal', 'troubleshoot'] },
  { id: 'bdcom-024', name: 'ONU Alarm History', purpose: 'Show ONU alarm history', vendor: 'BDCOM', category: 'Troubleshooting', command: 'show pon onu alarm epon {onu_id}', tags: ['alarm', 'onu'] },
  { id: 'bdcom-025', name: 'PON Errors', purpose: 'Show PON port error counters', vendor: 'BDCOM', category: 'Troubleshooting', command: 'show pon errors epon {pon_port}', tags: ['error', 'pon'] },
  // Monitoring
  { id: 'bdcom-026', name: 'ONU Distance', purpose: 'Check fiber distance to ONU', vendor: 'BDCOM', category: 'Monitoring', command: 'show pon onu distance interface epon {onu_id}', tags: ['distance', 'fiber'] },
  { id: 'bdcom-027', name: 'CPU Load', purpose: 'Show CPU utilization', vendor: 'BDCOM', category: 'Monitoring', command: 'show cpu', tags: ['cpu', 'load', 'monitoring'] },
  { id: 'bdcom-028', name: 'Memory Info', purpose: 'Show memory usage', vendor: 'BDCOM', category: 'Monitoring', command: 'show memory', tags: ['memory', 'monitoring'] },
  { id: 'bdcom-029', name: 'ONU Traffic', purpose: 'Display ONU traffic counters', vendor: 'BDCOM', category: 'Monitoring', command: 'show pon onu traffic epon {onu_id}', tags: ['traffic', 'onu'] },
  { id: 'bdcom-030', name: 'PON Traffic', purpose: 'Display PON port traffic', vendor: 'BDCOM', category: 'Monitoring', command: 'show interface epon {pon_port} counters', tags: ['traffic', 'pon'] },
  // Configuration
  { id: 'bdcom-031', name: 'ONU Bandwidth', purpose: 'Set ONU bandwidth limits', vendor: 'BDCOM', category: 'Configuration', command: 'pon-onu-mng epon {onu_id}\n bandwidth upstream {up_kbps} downstream {down_kbps}', tags: ['bandwidth', 'qos'] },
  { id: 'bdcom-032', name: 'Set ONU Description', purpose: 'Set description for ONU', vendor: 'BDCOM', category: 'Configuration', command: 'pon-onu-mng epon {onu_id}\n description {description}', tags: ['description', 'onu'] },
  { id: 'bdcom-033', name: 'ONU Firmware Upgrade', purpose: 'Upgrade ONU firmware', vendor: 'BDCOM', category: 'Configuration', command: 'pon-onu-firmware epon {onu_id} tftp {server_ip} {filename}', tags: ['firmware', 'upgrade'] },
  // System
  { id: 'bdcom-034', name: 'System Status', purpose: 'Display overall system status', vendor: 'BDCOM', category: 'System', command: 'show system status', tags: ['system', 'status'] },
  { id: 'bdcom-035', name: 'System Version', purpose: 'Show firmware version', vendor: 'BDCOM', category: 'System', command: 'show version', tags: ['version', 'firmware'] },
  { id: 'bdcom-036', name: 'Running Config', purpose: 'Display running configuration', vendor: 'BDCOM', category: 'System', command: 'show running-config', tags: ['config', 'running'] },
  { id: 'bdcom-037', name: 'Set Hostname', purpose: 'Configure OLT hostname', vendor: 'BDCOM', category: 'System', command: 'hostname {hostname}', tags: ['hostname', 'system'] },
  // PPPoE
  { id: 'bdcom-038', name: 'Show PPPoE Sessions', purpose: 'Display PPPoE sessions on ONU', vendor: 'BDCOM', category: 'PPPoE', command: 'show pppoe session interface epon {onu_id}', tags: ['pppoe', 'session'] },
  { id: 'bdcom-039', name: 'PPPoE Disconnect', purpose: 'Disconnect PPPoE session', vendor: 'BDCOM', category: 'PPPoE', command: 'clear pppoe session interface epon {onu_id}', tags: ['pppoe', 'disconnect'] },
  // DHCP
  { id: 'bdcom-040', name: 'DHCP Leases ONU', purpose: 'Show DHCP leases for ONU', vendor: 'BDCOM', category: 'DHCP', command: 'show dhcp lease interface epon {onu_id}', tags: ['dhcp', 'lease'] },
  // Backup
  { id: 'bdcom-041', name: 'Backup Running Config', purpose: 'Save current configuration to TFTP', vendor: 'BDCOM', category: 'Backup', command: 'copy running-config tftp {server_ip} {filename}', tags: ['backup', 'tftp', 'config'] },
  { id: 'bdcom-042', name: 'Restore Config', purpose: 'Restore configuration from TFTP', vendor: 'BDCOM', category: 'Restore', command: 'copy tftp {server_ip} {filename} startup-config', tags: ['restore', 'tftp'] },
  { id: 'bdcom-043', name: 'Save Config', purpose: 'Save running to startup', vendor: 'BDCOM', category: 'Backup', command: 'write', tags: ['save', 'config'] },
  // IGMP
  { id: 'bdcom-044', name: 'IGMP Groups', purpose: 'Show IGMP groups', vendor: 'BDCOM', category: 'IGMP', command: 'show igmp group', tags: ['igmp', 'multicast'] },
  // QoS
  { id: 'bdcom-045', name: 'QoS Profiles', purpose: 'Display QoS profiles', vendor: 'BDCOM', category: 'QoS', command: 'show qos profile', tags: ['qos', 'profile'] },
];

// ===================== C-DATA COMMANDS =====================
const cdataCommands: Command[] = [
  // ONU Commands
  { id: 'cdata-001', name: 'Show ONU List', purpose: 'List all ONUs on C-DATA OLT', vendor: 'C-DATA', category: 'ONU Commands', command: 'show gpon onu state pon {pon_id}', tags: ['onu', 'gpon', 'list'], exampleOutput: 'No.  ONU-ID  State   MAC Address       SN\n1    1       Online  AA:BB:CC:DD:EE:01  CDATA0001' },
  { id: 'cdata-002', name: 'ONU Optical Signal', purpose: 'Get optical power readings', vendor: 'C-DATA', category: 'ONU Commands', command: 'show gpon onu optical-info pon {pon_id} onu {onu_id}', tags: ['optical', 'power', 'dbm'] },
  { id: 'cdata-003', name: 'Delete ONU', purpose: 'Remove ONU from C-DATA system', vendor: 'C-DATA', category: 'ONU Commands', command: 'no gpon onu pon {pon_id} onu {onu_id}', tags: ['delete', 'onu'] },
  { id: 'cdata-004', name: 'ONU Deregister', purpose: 'Deregister ONU from PON - removes provisioning only', vendor: 'C-DATA', category: 'ONU Commands', command: 'gpon onu deregister pon {pon_id} onu {onu_id}', tags: ['deregister', 'deprovision', 'onu'], notes: 'Deregisters the ONU while maintaining the record in the system' },
  { id: 'cdata-005', name: 'ONU Register', purpose: 'Register/provision a new ONU', vendor: 'C-DATA', category: 'ONU Commands', command: 'gpon onu add pon {pon_id} sn {serial_number} profile {profile_name}', tags: ['register', 'add', 'onu'] },
  { id: 'cdata-006', name: 'Reboot ONU', purpose: 'Remotely reboot an ONU', vendor: 'C-DATA', category: 'ONU Commands', command: 'gpon onu reboot pon {pon_id} onu {onu_id}', tags: ['reboot', 'onu'] },
  { id: 'cdata-007', name: 'ONU Detail', purpose: 'Show detailed ONU information', vendor: 'C-DATA', category: 'ONU Commands', command: 'show gpon onu detail pon {pon_id} onu {onu_id}', tags: ['onu', 'detail'] },
  { id: 'cdata-008', name: 'ONU All Status', purpose: 'Show all ONU statuses across all PONs', vendor: 'C-DATA', category: 'ONU Commands', command: 'show gpon onu state all', tags: ['onu', 'all', 'status'] },
  // PON Commands
  { id: 'cdata-009', name: 'PON Port Status', purpose: 'Show PON port status', vendor: 'C-DATA', category: 'PON Commands', command: 'show gpon pon {pon_id}', tags: ['pon', 'status'] },
  { id: 'cdata-010', name: 'PON Port Enable', purpose: 'Enable a PON port', vendor: 'C-DATA', category: 'PON Commands', command: 'gpon pon enable {pon_id}', tags: ['pon', 'enable'] },
  { id: 'cdata-011', name: 'PON Port Disable', purpose: 'Disable a PON port', vendor: 'C-DATA', category: 'PON Commands', command: 'gpon pon disable {pon_id}', tags: ['pon', 'disable'] },
  { id: 'cdata-012', name: 'PON ONU Count', purpose: 'Show ONU count per PON', vendor: 'C-DATA', category: 'PON Commands', command: 'show gpon pon onu-count', tags: ['pon', 'count'] },
  { id: 'cdata-013', name: 'PON Deregister All', purpose: 'Deregister all ONUs on a PON port', vendor: 'C-DATA', category: 'PON Commands', command: 'gpon onu deregister pon {pon_id} all', tags: ['pon', 'deregister', 'batch'] },
  // VLAN Commands
  { id: 'cdata-014', name: 'VLAN Configuration', purpose: 'Configure VLAN on C-DATA OLT', vendor: 'C-DATA', category: 'VLAN Commands', command: 'vlan {vlan_id}\n port {port_id} mode access\n exit', tags: ['vlan', 'config', 'port'] },
  { id: 'cdata-015', name: 'Show All VLANs', purpose: 'List all VLANs', vendor: 'C-DATA', category: 'VLAN Commands', command: 'show vlan all', tags: ['vlan', 'all'] },
  { id: 'cdata-016', name: 'ONU VLAN Bind', purpose: 'Bind VLAN to ONU', vendor: 'C-DATA', category: 'VLAN Commands', command: 'gpon onu vlan pon {pon_id} onu {onu_id} vlan {vlan_id}', tags: ['vlan', 'onu'] },
  // Troubleshooting
  { id: 'cdata-017', name: 'Show Alarms', purpose: 'Display current system alarms', vendor: 'C-DATA', category: 'Troubleshooting', command: 'show alarm active', tags: ['alarm', 'troubleshoot'] },
  { id: 'cdata-018', name: 'ONU LOS List', purpose: 'Show ONUs with loss of signal', vendor: 'C-DATA', category: 'Troubleshooting', command: 'show gpon onu los all', tags: ['los', 'onu'] },
  { id: 'cdata-019', name: 'PON Alarm History', purpose: 'Show PON alarm history', vendor: 'C-DATA', category: 'Troubleshooting', command: 'show alarm history pon {pon_id}', tags: ['alarm', 'pon'] },
  // Monitoring
  { id: 'cdata-020', name: 'PON Traffic Statistics', purpose: 'Display PON port traffic counters', vendor: 'C-DATA', category: 'Monitoring', command: 'show gpon statistics pon {pon_id}', tags: ['traffic', 'statistics', 'pon'] },
  { id: 'cdata-021', name: 'ONU Traffic', purpose: 'Display ONU traffic stats', vendor: 'C-DATA', category: 'Monitoring', command: 'show gpon onu traffic pon {pon_id} onu {onu_id}', tags: ['traffic', 'onu'] },
  { id: 'cdata-022', name: 'CPU Usage', purpose: 'Show CPU utilization', vendor: 'C-DATA', category: 'Monitoring', command: 'show cpu', tags: ['cpu'] },
  { id: 'cdata-023', name: 'Memory Usage', purpose: 'Show memory utilization', vendor: 'C-DATA', category: 'Monitoring', command: 'show memory', tags: ['memory'] },
  // Configuration
  { id: 'cdata-024', name: 'ONU Bandwidth', purpose: 'Set ONU bandwidth profile', vendor: 'C-DATA', category: 'Configuration', command: 'gpon onu bandwidth pon {pon_id} onu {onu_id} down {down_mbps} up {up_mbps}', tags: ['bandwidth', 'qos'] },
  { id: 'cdata-025', name: 'ONU Description', purpose: 'Set ONU description', vendor: 'C-DATA', category: 'Configuration', command: 'gpon onu description pon {pon_id} onu {onu_id} {description}', tags: ['description'] },
  { id: 'cdata-026', name: 'ONU Firmware', purpose: 'Upgrade ONU firmware', vendor: 'C-DATA', category: 'Configuration', command: 'gpon onu firmware pon {pon_id} onu {onu_id} tftp {server} {filename}', tags: ['firmware', 'upgrade'] },
  // MAC Commands
  { id: 'cdata-027', name: 'MAC Flush', purpose: 'Clear MAC address table', vendor: 'C-DATA', category: 'MAC Commands', command: 'clear mac-address-table dynamic', tags: ['mac', 'flush', 'clear'] },
  { id: 'cdata-028', name: 'MAC Table', purpose: 'Show MAC address table', vendor: 'C-DATA', category: 'MAC Commands', command: 'show mac-address-table', tags: ['mac', 'table'] },
  { id: 'cdata-029', name: 'MAC Search', purpose: 'Search for specific MAC', vendor: 'C-DATA', category: 'MAC Commands', command: 'show mac-address-table address {mac_address}', tags: ['mac', 'search'] },
  // System
  { id: 'cdata-030', name: 'System Version', purpose: 'Display firmware and software version', vendor: 'C-DATA', category: 'System', command: 'show version', tags: ['version', 'firmware', 'software'] },
  { id: 'cdata-031', name: 'Running Config', purpose: 'Show running configuration', vendor: 'C-DATA', category: 'System', command: 'show running-config', tags: ['config', 'running'] },
  { id: 'cdata-032', name: 'Set Hostname', purpose: 'Configure OLT hostname', vendor: 'C-DATA', category: 'System', command: 'hostname {hostname}', tags: ['hostname'] },
  // PPPoE
  { id: 'cdata-033', name: 'PPPoE Sessions', purpose: 'Show PPPoE sessions on ONU', vendor: 'C-DATA', category: 'PPPoE', command: 'show pppoe session onu pon {pon_id} onu {onu_id}', tags: ['pppoe'] },
  { id: 'cdata-034', name: 'PPPoE Disconnect', purpose: 'Disconnect PPPoE session', vendor: 'C-DATA', category: 'PPPoE', command: 'clear pppoe session pon {pon_id} onu {onu_id}', tags: ['pppoe', 'disconnect'] },
  // DHCP
  { id: 'cdata-035', name: 'DHCP Leases', purpose: 'Show DHCP leases for ONU', vendor: 'C-DATA', category: 'DHCP', command: 'show dhcp lease onu pon {pon_id} onu {onu_id}', tags: ['dhcp'] },
  // Backup / Restore
  { id: 'cdata-036', name: 'Backup Config', purpose: 'Backup OLT config to TFTP', vendor: 'C-DATA', category: 'Backup', command: 'copy running-config tftp {server} {filename}', tags: ['backup'] },
  { id: 'cdata-037', name: 'Restore Config', purpose: 'Restore from TFTP', vendor: 'C-DATA', category: 'Restore', command: 'copy tftp {server} {filename} startup-config', tags: ['restore'] },
  { id: 'cdata-038', name: 'Save Config', purpose: 'Save running config', vendor: 'C-DATA', category: 'Backup', command: 'write', tags: ['save'] },
  // IGMP
  { id: 'cdata-039', name: 'IGMP Groups', purpose: 'Show IGMP multicast groups', vendor: 'C-DATA', category: 'IGMP', command: 'show igmp group', tags: ['igmp'] },
  // QoS
  { id: 'cdata-040', name: 'QoS Profiles', purpose: 'Display QoS profiles', vendor: 'C-DATA', category: 'QoS', command: 'show qos profile', tags: ['qos'] },
];

// ===================== ECOM COMMANDS =====================
const ecomCommands: Command[] = [
  // ONU Commands
  { id: 'ecom-001', name: 'Show ONU Status', purpose: 'Display ONU operational status', vendor: 'ECOM', category: 'ONU Commands', command: 'display ont info {pon_id} {onu_id}', tags: ['onu', 'status', 'info'] },
  { id: 'ecom-002', name: 'ONU Optical Power', purpose: 'View optical signal levels', vendor: 'ECOM', category: 'ONU Commands', command: 'display ont optical-info {pon_id} {onu_id}', tags: ['optical', 'power'] },
  { id: 'ecom-003', name: 'Delete ONU', purpose: 'Remove ONU configuration', vendor: 'ECOM', category: 'ONU Commands', command: 'ont delete {pon_id} {onu_id}', tags: ['delete', 'onu'] },
  { id: 'ecom-004', name: 'ONU Deregister', purpose: 'Deregister ONU - remove service provisioning', vendor: 'ECOM', category: 'ONU Commands', command: 'ont deregister {pon_id} {onu_id}', tags: ['deregister', 'deprovision', 'onu'], notes: 'Removes ONU service config but retains the record' },
  { id: 'ecom-005', name: 'ONU Register', purpose: 'Register new ONU', vendor: 'ECOM', category: 'ONU Commands', command: 'ont add {pon_id} sn {serial_number} profile {profile_name}', tags: ['register', 'add'] },
  { id: 'ecom-006', name: 'Reboot ONU', purpose: 'Reboot ONU remotely', vendor: 'ECOM', category: 'ONU Commands', command: 'ont reboot {pon_id} {onu_id}', tags: ['reboot', 'restart'] },
  { id: 'ecom-007', name: 'Reset ONU', purpose: 'Factory reset an ONU', vendor: 'ECOM', category: 'ONU Commands', command: 'ont reset {pon_id} {onu_id}', tags: ['reset', 'factory'] },
  { id: 'ecom-008', name: 'Show ONU by PON', purpose: 'List all ONUs on a PON port', vendor: 'ECOM', category: 'ONU Commands', command: 'display ont list {pon_id}', tags: ['onu', 'list', 'pon'] },
  { id: 'ecom-009', name: 'ONU All Status', purpose: 'Show all ONU statuses', vendor: 'ECOM', category: 'ONU Commands', command: 'display ont info all', tags: ['onu', 'all', 'status'] },
  // PON Commands
  { id: 'ecom-010', name: 'PON Port Status', purpose: 'Show PON port status', vendor: 'ECOM', category: 'PON Commands', command: 'display pon {pon_id}', tags: ['pon', 'status'] },
  { id: 'ecom-011', name: 'PON Port Enable', purpose: 'Enable a PON port', vendor: 'ECOM', category: 'PON Commands', command: 'pon enable {pon_id}', tags: ['pon', 'enable'] },
  { id: 'ecom-012', name: 'PON Port Disable', purpose: 'Disable a PON port', vendor: 'ECOM', category: 'PON Commands', command: 'pon disable {pon_id}', tags: ['pon', 'disable'] },
  { id: 'ecom-013', name: 'PON ONU Count', purpose: 'Show ONU count per PON', vendor: 'ECOM', category: 'PON Commands', command: 'display pon onu-count', tags: ['pon', 'count'] },
  { id: 'ecom-014', name: 'PON Deregister All', purpose: 'Deregister all ONUs on PON', vendor: 'ECOM', category: 'PON Commands', command: 'ont deregister {pon_id} all', tags: ['pon', 'deregister', 'batch'] },
  // VLAN Commands
  { id: 'ecom-015', name: 'VLAN Config', purpose: 'Configure VLAN', vendor: 'ECOM', category: 'VLAN Commands', command: 'vlan {vlan_id}\n name {vlan_name}', tags: ['vlan', 'config'] },
  { id: 'ecom-016', name: 'Show VLANs', purpose: 'Display all VLANs', vendor: 'ECOM', category: 'VLAN Commands', command: 'display vlan all', tags: ['vlan', 'all'] },
  { id: 'ecom-017', name: 'ONU VLAN', purpose: 'Set VLAN on ONU', vendor: 'ECOM', category: 'VLAN Commands', command: 'ont vlan {pon_id} {onu_id} vlan {vlan_id} mode tagged', tags: ['vlan', 'onu'] },
  // Troubleshooting
  { id: 'ecom-018', name: 'Show Active Alarms', purpose: 'List all active alarms', vendor: 'ECOM', category: 'Troubleshooting', command: 'display alarm active all', tags: ['alarm', 'troubleshoot'] },
  { id: 'ecom-019', name: 'ONU LOS', purpose: 'Show ONU loss of signal', vendor: 'ECOM', category: 'Troubleshooting', command: 'display ont los all', tags: ['los', 'onu'] },
  { id: 'ecom-020', name: 'Alarm History', purpose: 'Show alarm history', vendor: 'ECOM', category: 'Troubleshooting', command: 'display alarm history', tags: ['alarm', 'history'] },
  // Monitoring
  { id: 'ecom-021', name: 'ONU Traffic', purpose: 'Display ONU traffic stats', vendor: 'ECOM', category: 'Monitoring', command: 'display ont traffic {pon_id} {onu_id}', tags: ['traffic', 'onu'] },
  { id: 'ecom-022', name: 'PON Traffic', purpose: 'Display PON traffic', vendor: 'ECOM', category: 'Monitoring', command: 'display pon traffic {pon_id}', tags: ['traffic', 'pon'] },
  { id: 'ecom-023', name: 'CPU Usage', purpose: 'Show CPU utilization', vendor: 'ECOM', category: 'Monitoring', command: 'display cpu', tags: ['cpu'] },
  { id: 'ecom-024', name: 'Memory Usage', purpose: 'Show memory utilization', vendor: 'ECOM', category: 'Monitoring', command: 'display memory', tags: ['memory'] },
  // Configuration
  { id: 'ecom-025', name: 'Bandwidth Profile', purpose: 'Show subscriber bandwidth profile', vendor: 'ECOM', category: 'Configuration', command: 'display traffic profile id {profile_id}', tags: ['bandwidth', 'profile', 'qos'] },
  { id: 'ecom-026', name: 'Set ONU Bandwidth', purpose: 'Configure ONU bandwidth', vendor: 'ECOM', category: 'Configuration', command: 'ont bandwidth {pon_id} {onu_id} down {down_mbps} up {up_mbps}', tags: ['bandwidth'] },
  { id: 'ecom-027', name: 'ONU Description', purpose: 'Set ONU description', vendor: 'ECOM', category: 'Configuration', command: 'ont description {pon_id} {onu_id} {description}', tags: ['description'] },
  { id: 'ecom-028', name: 'ONU Firmware', purpose: 'Upgrade ONU firmware', vendor: 'ECOM', category: 'Configuration', command: 'ont firmware {pon_id} {onu_id} tftp {server} {filename}', tags: ['firmware'] },
  // MAC Commands
  { id: 'ecom-029', name: 'MAC Table', purpose: 'Show MAC address table', vendor: 'ECOM', category: 'MAC Commands', command: 'display mac-address-table', tags: ['mac', 'table'] },
  { id: 'ecom-030', name: 'MAC Search', purpose: 'Search for specific MAC', vendor: 'ECOM', category: 'MAC Commands', command: 'display mac-address-table address {mac_address}', tags: ['mac', 'search'] },
  { id: 'ecom-031', name: 'MAC by ONU', purpose: 'Show MAC on specific ONU', vendor: 'ECOM', category: 'MAC Commands', command: 'display mac-address-table ont {pon_id} {onu_id}', tags: ['mac', 'onu'] },
  // System
  { id: 'ecom-032', name: 'System Version', purpose: 'Show system version', vendor: 'ECOM', category: 'System', command: 'display version', tags: ['version'] },
  { id: 'ecom-033', name: 'Running Config', purpose: 'Show running config', vendor: 'ECOM', category: 'System', command: 'display running-config', tags: ['config'] },
  { id: 'ecom-034', name: 'Set Hostname', purpose: 'Configure OLT hostname', vendor: 'ECOM', category: 'System', command: 'sysname {hostname}', tags: ['hostname'] },
  // PPPoE
  { id: 'ecom-035', name: 'PPPoE Sessions', purpose: 'Show PPPoE sessions on ONU', vendor: 'ECOM', category: 'PPPoE', command: 'display pppoe session ont {pon_id} {onu_id}', tags: ['pppoe'] },
  { id: 'ecom-036', name: 'PPPoE Disconnect', purpose: 'Disconnect PPPoE session', vendor: 'ECOM', category: 'PPPoE', command: 'clear pppoe session ont {pon_id} {onu_id}', tags: ['pppoe', 'disconnect'] },
  // DHCP
  { id: 'ecom-037', name: 'DHCP Leases', purpose: 'Show DHCP leases', vendor: 'ECOM', category: 'DHCP', command: 'display dhcp lease all', tags: ['dhcp'] },
  // Backup / Restore
  { id: 'ecom-038', name: 'Backup Config', purpose: 'Backup config to TFTP', vendor: 'ECOM', category: 'Backup', command: 'save tftp {server} {filename}', tags: ['backup'] },
  { id: 'ecom-039', name: 'Restore Config', purpose: 'Restore config from TFTP', vendor: 'ECOM', category: 'Restore', command: 'load tftp {server} {filename}', tags: ['restore'] },
  { id: 'ecom-040', name: 'Save Config', purpose: 'Save current config', vendor: 'ECOM', category: 'Backup', command: 'save', tags: ['save'] },
  // IGMP
  { id: 'ecom-041', name: 'IGMP Groups', purpose: 'Show IGMP groups', vendor: 'ECOM', category: 'IGMP', command: 'display igmp group', tags: ['igmp'] },
  // QoS
  { id: 'ecom-042', name: 'QoS Profiles', purpose: 'Show QoS profiles', vendor: 'ECOM', category: 'QoS', command: 'display qos profile', tags: ['qos'] },
];

// ===================== HSGQ COMMANDS =====================
const hsgqCommands: Command[] = [
  // ONU Commands
  { id: 'hsgq-001', name: 'ONU List', purpose: 'Show all ONU on HSGQ OLT', vendor: 'HSGQ', category: 'ONU Commands', command: 'show onu all gpon-port {pon_id}', tags: ['onu', 'list', 'gpon'] },
  { id: 'hsgq-002', name: 'ONU Signal', purpose: 'Check ONU optical signal', vendor: 'HSGQ', category: 'ONU Commands', command: 'show onu signal gpon-port {pon_id} onu-id {onu_id}', tags: ['signal', 'optical'] },
  { id: 'hsgq-003', name: 'Delete ONU', purpose: 'Delete ONU from system', vendor: 'HSGQ', category: 'ONU Commands', command: 'no onu gpon-port {pon_id} onu-id {onu_id}', tags: ['delete', 'remove'] },
  { id: 'hsgq-004', name: 'ONU Deregister', purpose: 'Deregister ONU from PON port', vendor: 'HSGQ', category: 'ONU Commands', command: 'onu deregister gpon-port {pon_id} onu-id {onu_id}', tags: ['deregister', 'deprovision', 'onu'], notes: 'Deregisters ONU but maintains record in system' },
  { id: 'hsgq-005', name: 'ONU Register', purpose: 'Register new ONU', vendor: 'HSGQ', category: 'ONU Commands', command: 'onu register gpon-port {pon_id} sn {serial_number} profile {profile_name}', tags: ['register', 'provision'] },
  { id: 'hsgq-006', name: 'Reboot ONU', purpose: 'Reboot ONU remotely', vendor: 'HSGQ', category: 'ONU Commands', command: 'onu reboot gpon-port {pon_id} onu-id {onu_id}', tags: ['reboot'] },
  { id: 'hsgq-007', name: 'ONU Detail', purpose: 'Show detailed ONU info', vendor: 'HSGQ', category: 'ONU Commands', command: 'show onu detail gpon-port {pon_id} onu-id {onu_id}', tags: ['detail', 'info'] },
  { id: 'hsgq-008', name: 'ONU All Status', purpose: 'Show all ONU statuses', vendor: 'HSGQ', category: 'ONU Commands', command: 'show onu status all', tags: ['status', 'all'] },
  // PON Commands
  { id: 'hsgq-009', name: 'PON Port Status', purpose: 'Show PON port status', vendor: 'HSGQ', category: 'PON Commands', command: 'show gpon-port {pon_id}', tags: ['pon', 'status'] },
  { id: 'hsgq-010', name: 'PON Port Enable', purpose: 'Enable a PON port', vendor: 'HSGQ', category: 'PON Commands', command: 'gpon-port enable {pon_id}', tags: ['pon', 'enable'] },
  { id: 'hsgq-011', name: 'PON Port Disable', purpose: 'Disable a PON port', vendor: 'HSGQ', category: 'PON Commands', command: 'gpon-port disable {pon_id}', tags: ['pon', 'disable'] },
  { id: 'hsgq-012', name: 'PON ONU Count', purpose: 'Show ONU count per PON', vendor: 'HSGQ', category: 'PON Commands', command: 'show gpon-port onu-count', tags: ['pon', 'count'] },
  { id: 'hsgq-013', name: 'PON Deregister All', purpose: 'Deregister all ONUs on PON port', vendor: 'HSGQ', category: 'PON Commands', command: 'onu deregister gpon-port {pon_id} all', tags: ['pon', 'deregister', 'batch'] },
  // VLAN Commands
  { id: 'hsgq-014', name: 'Show VLANs', purpose: 'Display VLAN config', vendor: 'HSGQ', category: 'VLAN Commands', command: 'show vlan', tags: ['vlan'] },
  { id: 'hsgq-015', name: 'Create VLAN', purpose: 'Create a new VLAN', vendor: 'HSGQ', category: 'VLAN Commands', command: 'vlan add {vlan_id} name {vlan_name}', tags: ['vlan', 'create'] },
  { id: 'hsgq-016', name: 'ONU VLAN', purpose: 'Set VLAN on ONU', vendor: 'HSGQ', category: 'VLAN Commands', command: 'onu vlan gpon-port {pon_id} onu-id {onu_id} vlan {vlan_id}', tags: ['vlan', 'onu'] },
  // Troubleshooting
  { id: 'hsgq-017', name: 'ONU LOS', purpose: 'Show ONU loss of signal', vendor: 'HSGQ', category: 'Troubleshooting', command: 'show onu los all', tags: ['los', 'signal'] },
  { id: 'hsgq-018', name: 'PON Alarms', purpose: 'Show PON port alarms', vendor: 'HSGQ', category: 'Troubleshooting', command: 'show alarm pon {pon_id}', tags: ['alarm', 'pon'] },
  // Monitoring
  { id: 'hsgq-019', name: 'System Logs', purpose: 'View system event logs', vendor: 'HSGQ', category: 'Monitoring', command: 'show log events', tags: ['log', 'events', 'monitoring'] },
  { id: 'hsgq-020', name: 'ONU Traffic', purpose: 'Show ONU traffic stats', vendor: 'HSGQ', category: 'Monitoring', command: 'show onu traffic gpon-port {pon_id} onu-id {onu_id}', tags: ['traffic', 'onu'] },
  { id: 'hsgq-021', name: 'PON Traffic', purpose: 'Show PON traffic stats', vendor: 'HSGQ', category: 'Monitoring', command: 'show gpon-port traffic {pon_id}', tags: ['traffic', 'pon'] },
  { id: 'hsgq-022', name: 'CPU Usage', purpose: 'Show CPU utilization', vendor: 'HSGQ', category: 'Monitoring', command: 'show cpu', tags: ['cpu'] },
  { id: 'hsgq-023', name: 'Memory Usage', purpose: 'Show memory usage', vendor: 'HSGQ', category: 'Monitoring', command: 'show memory', tags: ['memory'] },
  // Configuration
  { id: 'hsgq-024', name: 'ONU Bandwidth', purpose: 'Set ONU bandwidth', vendor: 'HSGQ', category: 'Configuration', command: 'onu bandwidth gpon-port {pon_id} onu-id {onu_id} down {down_mbps} up {up_mbps}', tags: ['bandwidth'] },
  { id: 'hsgq-025', name: 'ONU Description', purpose: 'Set ONU description', vendor: 'HSGQ', category: 'Configuration', command: 'onu description gpon-port {pon_id} onu-id {onu_id} {description}', tags: ['description'] },
  { id: 'hsgq-026', name: 'ONU Firmware', purpose: 'Upgrade ONU firmware', vendor: 'HSGQ', category: 'Configuration', command: 'onu firmware gpon-port {pon_id} onu-id {onu_id} tftp {server} {filename}', tags: ['firmware'] },
  // MAC Commands
  { id: 'hsgq-027', name: 'MAC Table', purpose: 'Show MAC address table', vendor: 'HSGQ', category: 'MAC Commands', command: 'show mac-address-table', tags: ['mac'] },
  { id: 'hsgq-028', name: 'MAC by ONU', purpose: 'Show MAC on ONU', vendor: 'HSGQ', category: 'MAC Commands', command: 'show mac-address-table onu {onu_id}', tags: ['mac', 'onu'] },
  // System
  { id: 'hsgq-029', name: 'System Info', purpose: 'Show system information', vendor: 'HSGQ', category: 'System', command: 'show system information', tags: ['system', 'info'] },
  { id: 'hsgq-030', name: 'System Version', purpose: 'Show firmware version', vendor: 'HSGQ', category: 'System', command: 'show version', tags: ['version'] },
  { id: 'hsgq-031', name: 'Running Config', purpose: 'Display running config', vendor: 'HSGQ', category: 'System', command: 'show running-config', tags: ['config'] },
  // PPPoE
  { id: 'hsgq-032', name: 'PPPoE Sessions', purpose: 'Show PPPoE sessions', vendor: 'HSGQ', category: 'PPPoE', command: 'show pppoe session onu {onu_id}', tags: ['pppoe'] },
  // DHCP
  { id: 'hsgq-033', name: 'DHCP Leases', purpose: 'Show DHCP leases', vendor: 'HSGQ', category: 'DHCP', command: 'show dhcp lease', tags: ['dhcp'] },
  // Backup
  { id: 'hsgq-034', name: 'Backup Config', purpose: 'Backup config to TFTP', vendor: 'HSGQ', category: 'Backup', command: 'copy running-config tftp {server} {filename}', tags: ['backup'] },
  { id: 'hsgq-035', name: 'Save Config', purpose: 'Save current config', vendor: 'HSGQ', category: 'Backup', command: 'write', tags: ['save'] },
  // IGMP
  { id: 'hsgq-036', name: 'IGMP Groups', purpose: 'Show IGMP groups', vendor: 'HSGQ', category: 'IGMP', command: 'show igmp group', tags: ['igmp'] },
  // QoS
  { id: 'hsgq-037', name: 'QoS Profiles', purpose: 'Show QoS profiles', vendor: 'HSGQ', category: 'QoS', command: 'show qos profile', tags: ['qos'] },
];

// ===================== DBC COMMANDS =====================
const dbcCommands: Command[] = [
  // ONU Commands
  { id: 'dbc-001', name: 'ONU Registration', purpose: 'Register new ONU device', vendor: 'DBC', category: 'ONU Commands', command: 'onu-register {pon_id} sn {serial_number} profile {profile_name}', tags: ['register', 'provision', 'onu'] },
  { id: 'dbc-002', name: 'ONU Status Check', purpose: 'Check ONU connection status', vendor: 'DBC', category: 'ONU Commands', command: 'show onu status {onu_id}', tags: ['status', 'check'] },
  { id: 'dbc-003', name: 'Delete ONU', purpose: 'Remove ONU from system', vendor: 'DBC', category: 'ONU Commands', command: 'onu-delete {onu_id}', tags: ['delete', 'remove'] },
  { id: 'dbc-004', name: 'ONU Deregister', purpose: 'Deregister ONU from PON port', vendor: 'DBC', category: 'ONU Commands', command: 'onu-deregister {onu_id}', tags: ['deregister', 'deprovision', 'onu'], notes: 'Removes service provisioning but keeps ONU record' },
  { id: 'dbc-005', name: 'Reboot ONU', purpose: 'Reboot ONU remotely', vendor: 'DBC', category: 'ONU Commands', command: 'onu-reboot {onu_id}', tags: ['reboot'] },
  { id: 'dbc-006', name: 'ONU Optical Info', purpose: 'Show ONU optical power', vendor: 'DBC', category: 'ONU Commands', command: 'show onu optical {onu_id}', tags: ['optical', 'power'] },
  { id: 'dbc-007', name: 'Show ONU by PON', purpose: 'List ONUs on PON port', vendor: 'DBC', category: 'ONU Commands', command: 'show onu list pon {pon_id}', tags: ['onu', 'list'] },
  { id: 'dbc-008', name: 'ONU All Status', purpose: 'Show all ONU statuses', vendor: 'DBC', category: 'ONU Commands', command: 'show onu status all', tags: ['onu', 'all', 'status'] },
  // PON Commands
  { id: 'dbc-009', name: 'PON Port Status', purpose: 'Show PON port info', vendor: 'DBC', category: 'PON Commands', command: 'show pon {pon_id}', tags: ['pon', 'status'] },
  { id: 'dbc-010', name: 'PON Port Enable', purpose: 'Enable a PON port', vendor: 'DBC', category: 'PON Commands', command: 'pon enable {pon_id}', tags: ['pon', 'enable'] },
  { id: 'dbc-011', name: 'PON Port Disable', purpose: 'Disable a PON port', vendor: 'DBC', category: 'PON Commands', command: 'pon disable {pon_id}', tags: ['pon', 'disable'] },
  { id: 'dbc-012', name: 'PON ONU Count', purpose: 'Show ONU count per PON', vendor: 'DBC', category: 'PON Commands', command: 'show pon onu-count', tags: ['pon', 'count'] },
  { id: 'dbc-013', name: 'PON Deregister All', purpose: 'Deregister all ONUs on PON', vendor: 'DBC', category: 'PON Commands', command: 'onu-deregister pon {pon_id} all', tags: ['pon', 'deregister', 'batch'] },
  // VLAN Commands
  { id: 'dbc-014', name: 'VLAN Mapping', purpose: 'Configure VLAN mapping', vendor: 'DBC', category: 'VLAN Commands', command: 'vlan-map {onu_id} cvlan {cvlan} svlan {svlan}', tags: ['vlan', 'mapping', 'cvlan', 'svlan'] },
  { id: 'dbc-015', name: 'Show VLANs', purpose: 'Display all VLANs', vendor: 'DBC', category: 'VLAN Commands', command: 'show vlan all', tags: ['vlan', 'all'] },
  { id: 'dbc-016', name: 'Create VLAN', purpose: 'Create a new VLAN', vendor: 'DBC', category: 'VLAN Commands', command: 'vlan create {vlan_id} name {vlan_name}', tags: ['vlan', 'create'] },
  { id: 'dbc-017', name: 'Delete VLAN', purpose: 'Remove a VLAN', vendor: 'DBC', category: 'VLAN Commands', command: 'vlan delete {vlan_id}', tags: ['vlan', 'delete'] },
  // Troubleshooting
  { id: 'dbc-018', name: 'Fiber Test', purpose: 'Run optical fiber test', vendor: 'DBC', category: 'Troubleshooting', command: 'fiber-test {pon_id}', tags: ['fiber', 'test', 'optical'] },
  { id: 'dbc-019', name: 'ONU LOS', purpose: 'Show ONU loss of signal', vendor: 'DBC', category: 'Troubleshooting', command: 'show onu los all', tags: ['los', 'signal'] },
  { id: 'dbc-020', name: 'PON Alarms', purpose: 'Show PON alarms', vendor: 'DBC', category: 'Troubleshooting', command: 'show alarm pon {pon_id}', tags: ['alarm'] },
  // Monitoring
  { id: 'dbc-021', name: 'ONU Traffic', purpose: 'Show ONU traffic stats', vendor: 'DBC', category: 'Monitoring', command: 'show onu traffic {onu_id}', tags: ['traffic', 'onu'] },
  { id: 'dbc-022', name: 'PON Traffic', purpose: 'Show PON traffic stats', vendor: 'DBC', category: 'Monitoring', command: 'show pon traffic {pon_id}', tags: ['traffic', 'pon'] },
  { id: 'dbc-023', name: 'CPU Usage', purpose: 'Show CPU utilization', vendor: 'DBC', category: 'Monitoring', command: 'show cpu', tags: ['cpu'] },
  { id: 'dbc-024', name: 'Memory Usage', purpose: 'Show memory usage', vendor: 'DBC', category: 'Monitoring', command: 'show memory', tags: ['memory'] },
  // Configuration
  { id: 'dbc-025', name: 'ONU Bandwidth', purpose: 'Set ONU bandwidth', vendor: 'DBC', category: 'Configuration', command: 'onu-bandwidth {onu_id} down {down_mbps} up {up_mbps}', tags: ['bandwidth'] },
  { id: 'dbc-026', name: 'ONU Description', purpose: 'Set ONU description', vendor: 'DBC', category: 'Configuration', command: 'onu-description {onu_id} {description}', tags: ['description'] },
  { id: 'dbc-027', name: 'ONU Firmware', purpose: 'Upgrade ONU firmware', vendor: 'DBC', category: 'Configuration', command: 'onu-firmware {onu_id} tftp {server} {filename}', tags: ['firmware'] },
  // MAC Commands
  { id: 'dbc-028', name: 'MAC Table', purpose: 'Show MAC address table', vendor: 'DBC', category: 'MAC Commands', command: 'show mac-address-table', tags: ['mac'] },
  { id: 'dbc-029', name: 'MAC by ONU', purpose: 'Show MAC on ONU', vendor: 'DBC', category: 'MAC Commands', command: 'show mac-address-table onu {onu_id}', tags: ['mac', 'onu'] },
  { id: 'dbc-030', name: 'MAC Flush', purpose: 'Clear MAC table', vendor: 'DBC', category: 'MAC Commands', command: 'clear mac-address-table dynamic', tags: ['mac', 'flush'] },
  // System
  { id: 'dbc-031', name: 'System Info', purpose: 'Show system info', vendor: 'DBC', category: 'System', command: 'show system info', tags: ['system'] },
  { id: 'dbc-032', name: 'System Version', purpose: 'Show firmware version', vendor: 'DBC', category: 'System', command: 'show version', tags: ['version'] },
  { id: 'dbc-033', name: 'Running Config', purpose: 'Show running config', vendor: 'DBC', category: 'System', command: 'show running-config', tags: ['config'] },
  // PPPoE
  { id: 'dbc-034', name: 'PPPoE Sessions', purpose: 'Show PPPoE sessions', vendor: 'DBC', category: 'PPPoE', command: 'show pppoe session onu {onu_id}', tags: ['pppoe'] },
  { id: 'dbc-035', name: 'PPPoE Disconnect', purpose: 'Disconnect PPPoE session', vendor: 'DBC', category: 'PPPoE', command: 'pppoe-disconnect onu {onu_id}', tags: ['pppoe', 'disconnect'] },
  // DHCP
  { id: 'dbc-036', name: 'DHCP Leases', purpose: 'Show DHCP leases', vendor: 'DBC', category: 'DHCP', command: 'show dhcp lease onu {onu_id}', tags: ['dhcp'] },
  // Backup
  { id: 'dbc-037', name: 'Backup Config', purpose: 'Backup to TFTP', vendor: 'DBC', category: 'Backup', command: 'copy running-config tftp {server} {filename}', tags: ['backup'] },
  { id: 'dbc-038', name: 'Restore Config', purpose: 'Restore from TFTP', vendor: 'DBC', category: 'Restore', command: 'copy tftp {server} {filename} startup-config', tags: ['restore'] },
  { id: 'dbc-039', name: 'Save Config', purpose: 'Save running config', vendor: 'DBC', category: 'Backup', command: 'write', tags: ['save'] },
  // IGMP
  { id: 'dbc-040', name: 'IGMP Groups', purpose: 'Show IGMP groups', vendor: 'DBC', category: 'IGMP', command: 'show igmp group', tags: ['igmp'] },
  // QoS
  { id: 'dbc-041', name: 'QoS Profiles', purpose: 'Show QoS profiles', vendor: 'DBC', category: 'QoS', command: 'show qos profile', tags: ['qos'] },
];

// ===================== CORELINK COMMANDS =====================
const corelinkCommands: Command[] = [
  // ONU Commands
  { id: 'corelink-001', name: 'Show ONU', purpose: 'List all registered ONU', vendor: 'CoreLink', category: 'ONU Commands', command: 'cl show gpon onu {pon_id}', tags: ['onu', 'list'] },
  { id: 'corelink-002', name: 'ONU Deregister', purpose: 'Deregister ONU from PON port', vendor: 'CoreLink', category: 'ONU Commands', command: 'cl gpon onu deregister {onu_id}', tags: ['deregister', 'deprovision', 'onu'], notes: 'Deregisters ONU - removes service but keeps record' },
  { id: 'corelink-003', name: 'ONU Delete', purpose: 'Delete ONU from system entirely', vendor: 'CoreLink', category: 'ONU Commands', command: 'cl gpon onu delete {onu_id}', tags: ['delete', 'remove'] },
  { id: 'corelink-004', name: 'ONU Register', purpose: 'Register/provision new ONU', vendor: 'CoreLink', category: 'ONU Commands', command: 'cl gpon onu add pon {pon_id} sn {serial_number} profile {profile_name}', tags: ['register', 'add'] },
  { id: 'corelink-005', name: 'Reboot ONU', purpose: 'Reboot ONU remotely', vendor: 'CoreLink', category: 'ONU Commands', command: 'cl gpon onu reboot {onu_id}', tags: ['reboot'] },
  { id: 'corelink-006', name: 'ONU Optical Info', purpose: 'Show ONU optical power', vendor: 'CoreLink', category: 'ONU Commands', command: 'cl gpon onu optical {onu_id}', tags: ['optical', 'power'] },
  { id: 'corelink-007', name: 'ONU Detail', purpose: 'Show ONU detailed info', vendor: 'CoreLink', category: 'ONU Commands', command: 'cl show gpon onu detail {onu_id}', tags: ['detail', 'info'] },
  { id: 'corelink-008', name: 'ONU All Status', purpose: 'Show all ONU statuses', vendor: 'CoreLink', category: 'ONU Commands', command: 'cl show gpon onu all status', tags: ['all', 'status'] },
  // PON Commands
  { id: 'corelink-009', name: 'PON Port Status', purpose: 'Show PON port status', vendor: 'CoreLink', category: 'PON Commands', command: 'cl show gpon pon {pon_id}', tags: ['pon', 'status'] },
  { id: 'corelink-010', name: 'PON Port Enable', purpose: 'Enable a PON port', vendor: 'CoreLink', category: 'PON Commands', command: 'cl gpon pon enable {pon_id}', tags: ['pon', 'enable'] },
  { id: 'corelink-011', name: 'PON Port Disable', purpose: 'Disable a PON port', vendor: 'CoreLink', category: 'PON Commands', command: 'cl gpon pon disable {pon_id}', tags: ['pon', 'disable'] },
  { id: 'corelink-012', name: 'PON ONU Count', purpose: 'Show ONU count per PON', vendor: 'CoreLink', category: 'PON Commands', command: 'cl show gpon pon onu-count', tags: ['pon', 'count'] },
  { id: 'corelink-013', name: 'PON Deregister All', purpose: 'Deregister all ONUs on PON port', vendor: 'CoreLink', category: 'PON Commands', command: 'cl gpon onu deregister pon {pon_id} all', tags: ['pon', 'deregister', 'batch'] },
  // Monitoring
  { id: 'corelink-014', name: 'Show Subscribers', purpose: 'Display subscriber information', vendor: 'CoreLink', category: 'Monitoring', command: 'cl show subscriber all', tags: ['subscriber', 'monitoring'] },
  { id: 'corelink-015', name: 'Traffic Statistics', purpose: 'Display traffic counters', vendor: 'CoreLink', category: 'Monitoring', command: 'cl show traffic-statistics {pon_id}', tags: ['traffic', 'statistics'] },
  { id: 'corelink-016', name: 'ONU Traffic', purpose: 'Show ONU traffic stats', vendor: 'CoreLink', category: 'Monitoring', command: 'cl show onu traffic {onu_id}', tags: ['traffic', 'onu'] },
  { id: 'corelink-017', name: 'CPU Usage', purpose: 'Show CPU utilization', vendor: 'CoreLink', category: 'Monitoring', command: 'cl show cpu', tags: ['cpu'] },
  { id: 'corelink-018', name: 'Memory Usage', purpose: 'Show memory utilization', vendor: 'CoreLink', category: 'Monitoring', command: 'cl show memory', tags: ['memory'] },
  // VLAN Commands
  { id: 'corelink-019', name: 'Show VLANs', purpose: 'Display all VLANs', vendor: 'CoreLink', category: 'VLAN Commands', command: 'cl show vlan all', tags: ['vlan'] },
  { id: 'corelink-020', name: 'Create VLAN', purpose: 'Create a new VLAN', vendor: 'CoreLink', category: 'VLAN Commands', command: 'cl vlan add {vlan_id} name {vlan_name}', tags: ['vlan', 'create'] },
  { id: 'corelink-021', name: 'ONU VLAN', purpose: 'Configure VLAN on ONU', vendor: 'CoreLink', category: 'VLAN Commands', command: 'cl gpon onu vlan {onu_id} vlan {vlan_id}', tags: ['vlan', 'onu'] },
  // Troubleshooting
  { id: 'corelink-022', name: 'ONU LOS', purpose: 'Show ONUs with loss of signal', vendor: 'CoreLink', category: 'Troubleshooting', command: 'cl show gpon onu los all', tags: ['los', 'signal'] },
  { id: 'corelink-023', name: 'PON Alarms', purpose: 'Show PON alarms', vendor: 'CoreLink', category: 'Troubleshooting', command: 'cl show alarm pon {pon_id}', tags: ['alarm'] },
  // Configuration
  { id: 'corelink-024', name: 'ONU Bandwidth', purpose: 'Set ONU bandwidth', vendor: 'CoreLink', category: 'Configuration', command: 'cl gpon onu bandwidth {onu_id} down {down_mbps} up {up_mbps}', tags: ['bandwidth'] },
  { id: 'corelink-025', name: 'ONU Description', purpose: 'Set ONU description', vendor: 'CoreLink', category: 'Configuration', command: 'cl gpon onu description {onu_id} {description}', tags: ['description'] },
  { id: 'corelink-026', name: 'ONU Firmware', purpose: 'Upgrade ONU firmware', vendor: 'CoreLink', category: 'Configuration', command: 'cl gpon onu firmware {onu_id} tftp {server} {filename}', tags: ['firmware'] },
  // MAC Commands
  { id: 'corelink-027', name: 'MAC Table', purpose: 'Show MAC address table', vendor: 'CoreLink', category: 'MAC Commands', command: 'cl show mac-address-table', tags: ['mac'] },
  { id: 'corelink-028', name: 'MAC by ONU', purpose: 'Show MAC on specific ONU', vendor: 'CoreLink', category: 'MAC Commands', command: 'cl show mac-address-table onu {onu_id}', tags: ['mac', 'onu'] },
  // System
  { id: 'corelink-029', name: 'System Info', purpose: 'Show system info', vendor: 'CoreLink', category: 'System', command: 'cl show system info', tags: ['system'] },
  { id: 'corelink-030', name: 'System Version', purpose: 'Show firmware version', vendor: 'CoreLink', category: 'System', command: 'cl show version', tags: ['version'] },
  { id: 'corelink-031', name: 'Running Config', purpose: 'Show running config', vendor: 'CoreLink', category: 'System', command: 'cl show running-config', tags: ['config'] },
  // PPPoE
  { id: 'corelink-032', name: 'PPPoE Sessions', purpose: 'Show PPPoE sessions', vendor: 'CoreLink', category: 'PPPoE', command: 'cl show pppoe session onu {onu_id}', tags: ['pppoe'] },
  { id: 'corelink-033', name: 'PPPoE Disconnect', purpose: 'Disconnect PPPoE session', vendor: 'CoreLink', category: 'PPPoE', command: 'cl pppoe disconnect onu {onu_id}', tags: ['pppoe', 'disconnect'] },
  // DHCP
  { id: 'corelink-034', name: 'DHCP Leases', purpose: 'Show DHCP leases', vendor: 'CoreLink', category: 'DHCP', command: 'cl show dhcp lease onu {onu_id}', tags: ['dhcp'] },
  // Backup
  { id: 'corelink-035', name: 'Backup Config', purpose: 'Backup config to TFTP', vendor: 'CoreLink', category: 'Backup', command: 'cl copy running-config tftp {server} {filename}', tags: ['backup'] },
  { id: 'corelink-036', name: 'Restore Config', purpose: 'Restore from TFTP', vendor: 'CoreLink', category: 'Restore', command: 'cl copy tftp {server} {filename} startup-config', tags: ['restore'] },
  { id: 'corelink-037', name: 'Save Config', purpose: 'Save running config', vendor: 'CoreLink', category: 'Backup', command: 'cl write', tags: ['save'] },
  // IGMP
  { id: 'corelink-038', name: 'IGMP Groups', purpose: 'Show IGMP groups', vendor: 'CoreLink', category: 'IGMP', command: 'cl show igmp group', tags: ['igmp'] },
  // QoS
  { id: 'corelink-039', name: 'QoS Profiles', purpose: 'Show QoS profiles', vendor: 'CoreLink', category: 'QoS', command: 'cl show qos profile', tags: ['qos'] },
];

export const allCommands: Command[] = [
  ...vsolCommands,
  ...bdcomCommands,
  ...cdataCommands,
  ...ecomCommands,
  ...hsgqCommands,
  ...dbcCommands,
  ...corelinkCommands,
];

export const getCommandsByVendor = (vendor: string) =>
  allCommands.filter((c) => c.vendor === vendor);

export const getCommandsByCategory = (category: string) =>
  allCommands.filter((c) => c.category === category);

export const searchCommands = (query: string) => {
  const q = query.toLowerCase();
  return allCommands.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.purpose.toLowerCase().includes(q) ||
      c.command.toLowerCase().includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(q))
  );
};
