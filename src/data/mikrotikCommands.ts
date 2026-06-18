export interface MikroTikCommand {
  id: string;
  name: string;
  purpose: string;
  category: string;
  command: string;
  tags: string[];
  exampleOutput?: string;
}

export const mikrotikCategories = [
  'System', 'PPPoE', 'DHCP', 'ARP', 'Firewall',
  'Routing', 'Queue', 'Monitoring', 'Wireless', 'Hotspot',
  'BGP', 'OSPF', 'VPN', 'Interfaces', 'Logs',
];

export const mikrotikCommands: MikroTikCommand[] = [
  // System
  { id: 'mt-sys-001', name: 'System Identity', purpose: 'Show router identity', category: 'System', command: '/system identity print', tags: ['system', 'identity'], exampleOutput: 'name: MikroTik-Router-01' },
  { id: 'mt-sys-002', name: 'System Resources', purpose: 'Display CPU, Memory, Uptime', category: 'System', command: '/system resource print', tags: ['cpu', 'memory', 'uptime'], exampleOutput: 'uptime: 45d2h\ncpu-load: 23%\nfree-memory: 128MB' },
  { id: 'mt-sys-003', name: 'Reboot Router', purpose: 'Reboot the MikroTik device', category: 'System', command: '/system reboot', tags: ['reboot', 'restart'] },
  { id: 'mt-sys-004', name: 'Users List', purpose: 'Show all users', category: 'System', command: '/user print', tags: ['users', 'security'] },
  { id: 'mt-sys-005', name: 'Export Config', purpose: 'Export full configuration', category: 'System', command: '/export file=backup-config', tags: ['export', 'backup', 'config'] },
  { id: 'mt-sys-006', name: 'Import Config', purpose: 'Import configuration file', category: 'System', command: '/import file-name=backup-config.rsc', tags: ['import', 'restore', 'config'] },
  // PPPoE
  { id: 'mt-ppp-001', name: 'Active PPPoE Sessions', purpose: 'Show all active PPPoE connections', category: 'PPPoE', command: '/ppp active print', tags: ['pppoe', 'active', 'sessions'], exampleOutput: 'NAME        SERVICE  CALLER-ID        ADDRESS\nuser001     pppoe    AA:BB:CC:DD:EE:01 10.0.0.2' },
  { id: 'mt-ppp-002', name: 'PPPoE Users', purpose: 'List PPPoE user accounts', category: 'PPPoE', command: '/ppp secret print', tags: ['pppoe', 'users', 'secrets'] },
  { id: 'mt-ppp-003', name: 'Disconnect PPPoE User', purpose: 'Force disconnect a PPPoE session', category: 'PPPoE', command: '/ppp active remove [find name="{username}"]', tags: ['pppoe', 'disconnect', 'kick'] },
  { id: 'mt-ppp-004', name: 'Disable PPPoE User', purpose: 'Disable a PPPoE user account', category: 'PPPoE', command: '/ppp secret disable [find name="{username}"]', tags: ['pppoe', 'disable'] },
  { id: 'mt-ppp-005', name: 'Enable PPPoE User', purpose: 'Enable a disabled PPPoE account', category: 'PPPoE', command: '/ppp secret enable [find name="{username}"]', tags: ['pppoe', 'enable'] },
  { id: 'mt-ppp-006', name: 'Add PPPoE User', purpose: 'Create new PPPoE user', category: 'PPPoE', command: '/ppp secret add name="{username}" password="{password}" service=pppoe profile="{profile}"', tags: ['pppoe', 'add', 'create'] },
  { id: 'mt-ppp-007', name: 'Remove PPPoE User', purpose: 'Delete a PPPoE user', category: 'PPPoE', command: '/ppp secret remove [find name="{username}"]', tags: ['pppoe', 'remove', 'delete'] },
  { id: 'mt-ppp-008', name: 'PPPoE Profiles', purpose: 'List all PPPoE profiles', category: 'PPPoE', command: '/ppp profile print', tags: ['pppoe', 'profile'] },
  // DHCP
  { id: 'mt-dhcp-001', name: 'DHCP Leases', purpose: 'Show all DHCP leases', category: 'DHCP', command: '/ip dhcp-server lease print', tags: ['dhcp', 'leases'], exampleOutput: 'ADDRESS    MAC-ADDRESS       CLIENT-ID  HOST-NAME\n10.0.0.5   AA:BB:CC:DD:EE:02  --         Client-PC' },
  { id: 'mt-dhcp-002', name: 'Find DHCP by IP', purpose: 'Search DHCP lease by IP address', category: 'DHCP', command: '/ip dhcp-server lease print where address={ip_address}', tags: ['dhcp', 'search', 'ip'] },
  { id: 'mt-dhcp-003', name: 'Find DHCP by MAC', purpose: 'Search DHCP lease by MAC', category: 'DHCP', command: '/ip dhcp-server lease print where mac-address="{mac_address}"', tags: ['dhcp', 'search', 'mac'] },
  { id: 'mt-dhcp-004', name: 'Remove DHCP Lease', purpose: 'Delete a DHCP lease entry', category: 'DHCP', command: '/ip dhcp-server lease remove [find address={ip_address}]', tags: ['dhcp', 'remove', 'delete'] },
  { id: 'mt-dhcp-005', name: 'Make Static Lease', purpose: 'Convert dynamic lease to static', category: 'DHCP', command: '/ip dhcp-server lease make-static [find address={ip_address}]', tags: ['dhcp', 'static'] },
  // Firewall
  { id: 'mt-fw-001', name: 'Show Firewall Rules', purpose: 'List all firewall filter rules', category: 'Firewall', command: '/ip firewall filter print', tags: ['firewall', 'rules'] },
  { id: 'mt-fw-002', name: 'Show NAT Rules', purpose: 'List all NAT rules', category: 'Firewall', command: '/ip firewall nat print', tags: ['nat', 'firewall'] },
  { id: 'mt-fw-003', name: 'Block IP', purpose: 'Add IP to drop list', category: 'Firewall', command: '/ip firewall address-list add list=blocked-ips address={ip_address}', tags: ['block', 'firewall', 'security'] },
  { id: 'mt-fw-004', name: 'Address Lists', purpose: 'Show all address lists', category: 'Firewall', command: '/ip firewall address-list print', tags: ['address-list', 'firewall'] },
  // Routing
  { id: 'mt-rt-001', name: 'Routing Table', purpose: 'Show IP routing table', category: 'Routing', command: '/ip route print', tags: ['routing', 'table'] },
  { id: 'mt-rt-002', name: 'Add Static Route', purpose: 'Add static route', category: 'Routing', command: '/ip route add dst-address={network/prefix} gateway={gateway}', tags: ['routing', 'static'] },
  // Queue
  { id: 'mt-q-001', name: 'Simple Queues', purpose: 'Show all simple queues', category: 'Queue', command: '/queue simple print', tags: ['queue', 'bandwidth'] },
  { id: 'mt-q-002', name: 'Queue Tree', purpose: 'Show queue tree', category: 'Queue', command: '/queue tree print', tags: ['queue', 'tree'] },
  // Monitoring
  { id: 'mt-mon-001', name: 'Interface Traffic', purpose: 'Monitor interface traffic', category: 'Monitoring', command: '/interface monitor-traffic {interface} once', tags: ['traffic', 'monitor', 'interface'] },
  { id: 'mt-mon-002', name: 'IP Neighbors', purpose: 'Show CDP/LLDP neighbors', category: 'Monitoring', command: '/ip neighbor print', tags: ['neighbors', 'discovery'] },
  { id: 'mt-mon-003', name: 'Ping', purpose: 'Ping a host', category: 'Monitoring', command: '/ping {ip_address} count=4', tags: ['ping', 'connectivity'] },
  { id: 'mt-mon-004', name: 'Traceroute', purpose: 'Trace route to destination', category: 'Monitoring', command: '/tool traceroute {ip_address}', tags: ['traceroute', 'path'] },
  // ARP
  { id: 'mt-arp-001', name: 'ARP Table', purpose: 'Show ARP table entries', category: 'ARP', command: '/ip arp print', tags: ['arp', 'table'] },
  { id: 'mt-arp-002', name: 'Find ARP by MAC', purpose: 'Find ARP entry by MAC', category: 'ARP', command: '/ip arp print where mac-address="{mac_address}"', tags: ['arp', 'mac', 'search'] },
  { id: 'mt-arp-003', name: 'Flush ARP', purpose: 'Clear all ARP entries', category: 'ARP', command: '/ip arp remove [find dynamic=yes]', tags: ['arp', 'flush', 'clear'] },
  // BGP
  { id: 'mt-bgp-001', name: 'BGP Peers', purpose: 'Show BGP peer connections', category: 'BGP', command: '/routing bgp peer print', tags: ['bgp', 'peers'] },
  { id: 'mt-bgp-002', name: 'BGP Routes', purpose: 'Show BGP routing table', category: 'BGP', command: '/routing bgp advertisements print peer={peer_name}', tags: ['bgp', 'routes'] },
  // Logs
  { id: 'mt-log-001', name: 'System Logs', purpose: 'View system log', category: 'Logs', command: '/log print', tags: ['logs', 'system'] },
  { id: 'mt-log-002', name: 'Filter Logs', purpose: 'Filter logs by topic', category: 'Logs', command: '/log print where topics~"{topic}"', tags: ['logs', 'filter'] },
  // Interfaces
  { id: 'mt-if-001', name: 'Interface List', purpose: 'Show all interfaces', category: 'Interfaces', command: '/interface print', tags: ['interface', 'list'] },
  { id: 'mt-if-002', name: 'Interface Stats', purpose: 'Show interface statistics', category: 'Interfaces', command: '/interface print stats', tags: ['interface', 'statistics'] },
  // Hotspot
  { id: 'mt-hs-001', name: 'Hotspot Users', purpose: 'List all hotspot users', category: 'Hotspot', command: '/ip hotspot user print', tags: ['hotspot', 'users'] },
  { id: 'mt-hs-002', name: 'Active Hotspot', purpose: 'Show active hotspot sessions', category: 'Hotspot', command: '/ip hotspot active print', tags: ['hotspot', 'active'] },
  // VPN
  { id: 'mt-vpn-001', name: 'VPN Interfaces', purpose: 'Show VPN connections', category: 'VPN', command: '/interface l2tp-client print', tags: ['vpn', 'l2tp'] },
  { id: 'mt-vpn-002', name: 'OpenVPN Status', purpose: 'Show OpenVPN connection status', category: 'VPN', command: '/interface ovpn-client print', tags: ['vpn', 'openvpn'] },
];
