import { SERVICE_METRICS } from './metricsData.js';
import {
  getAverageLatency,
  getUnhealthyServices,
  formatServiceReport
} from './analyzer.js';

const LATENCY_THRESHOLD_MS = 200;

console.log(' Cloud Microservice Metrics Report (ES6) \n');

const serviceTable = SERVICE_METRICS.map(formatServiceReport);
console.table(serviceTable);

const avgLatency = getAverageLatency(SERVICE_METRICS);
const unhealthy = getUnhealthyServices(SERVICE_METRICS, LATENCY_THRESHOLD_MS);

console.log('\n Summary ');
console.table([
  {
    'Total Services': SERVICE_METRICS.length,
    'Avg Latency (ms)': avgLatency,
    'Threshold (ms)': LATENCY_THRESHOLD_MS,
    'Alerts Triggered': unhealthy.length
  }
]);

if (unhealthy.length > 0) {
  console.log('\n Degraded / High Latency Alerts ');
  const alertTable = unhealthy.map(({ name, region, latencyMs, statusCode }) => ({
    Service: name,
    Region: region,
    'Latency (ms)': latencyMs,
    Status: statusCode,
    Reason: statusCode >= 400 ? `HTTP ${statusCode}` : `Latency > ${LATENCY_THRESHOLD_MS}ms`
  }));
  console.table(alertTable);
}
