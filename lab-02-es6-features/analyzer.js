export const getAverageLatency = (services) => {
  let totalLatency = 0;

  for (const { latencyMs } of services) {
    totalLatency += latencyMs;
  }

  return Number((totalLatency / services.length).toFixed(2));
};

export const getUnhealthyServices = (services, latencyThreshold = 200) => {
  return services.filter(
    ({ latencyMs, statusCode }) => statusCode >= 400 || latencyMs > latencyThreshold
  );
};

export const formatServiceReport = ({ id, name, region, latencyMs, statusCode, uptimePct }) => {
  const health = statusCode >= 400 ? 'DEGRADED' : 'HEALTHY';
  return {
    ID: id,
    Service: name,
    Region: region,
    'Latency (ms)': latencyMs,
    Status: statusCode,
    'Uptime (%)': `${uptimePct}%`,
    Health: health
  };
};
