// Dashboard KPI and chart data

export const kpiData = {
  onlineONU: 2847,
  offlineONU: 143,
  losONU: 27,
  dyingGasp: 8,
  activePON: 64,
  cpuUsage: 34,
  memoryUsage: 67,
  temperature: 42,
  activePPPoE: 1923,
  dhcpLeases: 756,
};

export const onuTrendData = [
  { time: '00:00', online: 2680, offline: 120 },
  { time: '02:00', online: 2700, offline: 115 },
  { time: '04:00', online: 2650, offline: 130 },
  { time: '06:00', online: 2720, offline: 110 },
  { time: '08:00', online: 2820, offline: 140 },
  { time: '10:00', online: 2860, offline: 155 },
  { time: '12:00', online: 2890, offline: 160 },
  { time: '14:00', online: 2870, offline: 148 },
  { time: '16:00', online: 2850, offline: 145 },
  { time: '18:00', online: 2880, offline: 153 },
  { time: '20:00', online: 2847, offline: 143 },
  { time: '22:00', online: 2830, offline: 140 },
];

export const trafficData = [
  { time: '00:00', uplink: 1200, downlink: 4500 },
  { time: '02:00', uplink: 800, downlink: 2800 },
  { time: '04:00', uplink: 650, downlink: 2200 },
  { time: '06:00', uplink: 900, downlink: 3200 },
  { time: '08:00', uplink: 1800, downlink: 6500 },
  { time: '10:00', uplink: 2200, downlink: 8100 },
  { time: '12:00', uplink: 2800, downlink: 9200 },
  { time: '14:00', uplink: 2600, downlink: 8800 },
  { time: '16:00', uplink: 2400, downlink: 8200 },
  { time: '18:00', uplink: 3200, downlink: 11000 },
  { time: '20:00', uplink: 3600, downlink: 12400 },
  { time: '22:00', uplink: 2900, downlink: 9800 },
];

export const ponUtilizationData = [
  { pon: 'PON 1/1', utilization: 78 },
  { pon: 'PON 1/2', utilization: 85 },
  { pon: 'PON 1/3', utilization: 62 },
  { pon: 'PON 1/4', utilization: 91 },
  { pon: 'PON 1/5', utilization: 45 },
  { pon: 'PON 1/6', utilization: 73 },
  { pon: 'PON 1/7', utilization: 88 },
  { pon: 'PON 1/8', utilization: 56 },
];

export const subscriberData = [
  { name: 'PPPoE', value: 1923, color: '#00d4ff' },
  { name: 'DHCP', value: 756, color: '#00ff88' },
  { name: 'Static', value: 168, color: '#ffcc00' },
];

export const recentAlerts = [
  { id: 1, type: 'LOS', onu: '1/2/15', message: 'ONU Loss of Signal', time: '2 min ago', severity: 'critical' },
  { id: 2, type: 'DYING_GASP', onu: '1/3/8', message: 'ONU Dying Gasp Event', time: '5 min ago', severity: 'critical' },
  { id: 3, type: 'OFFLINE', onu: '1/1/22', message: 'ONU Went Offline', time: '12 min ago', severity: 'warning' },
  { id: 4, type: 'HIGH_CPU', onu: null, message: 'CPU Usage Above 80%', time: '18 min ago', severity: 'warning' },
  { id: 5, type: 'ONLINE', onu: '1/4/5', message: 'ONU Came Online', time: '23 min ago', severity: 'info' },
  { id: 6, type: 'LOS', onu: '1/2/19', message: 'ONU Loss of Signal', time: '31 min ago', severity: 'critical' },
];

export const deviceStatuses = [
  { name: 'VSOL-OLT-01', ip: '192.168.1.10', status: 'online', uptime: '45d 12h', onu: 320 },
  { name: 'BDCOM-OLT-02', ip: '192.168.1.11', status: 'online', uptime: '30d 8h', onu: 280 },
  { name: 'CDATA-OLT-03', ip: '192.168.1.12', status: 'online', uptime: '22d 4h', onu: 415 },
  { name: 'ECOM-OLT-04', ip: '192.168.1.13', status: 'warning', uptime: '15d 2h', onu: 198 },
  { name: 'HSGQ-OLT-05', ip: '192.168.1.14', status: 'online', uptime: '60d 18h', onu: 256 },
  { name: 'DBC-OLT-06', ip: '192.168.1.15', status: 'offline', uptime: '0d 0h', onu: 0 },
  { name: 'CORELINK-OLT-07', ip: '192.168.1.16', status: 'online', uptime: '12d 6h', onu: 180 },
];
