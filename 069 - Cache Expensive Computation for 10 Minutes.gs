function getExpensiveResult() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('expensive');
  if (cached) return JSON.parse(cached);

  const result = { time: new Date(), value: Math.random() };
  cache.put('expensive', JSON.stringify(result), 600);
  return result;
}
