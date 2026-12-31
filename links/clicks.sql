SELECT index1 AS link, blob1 AS source, SUM(_sample_interval) AS requests
FROM tsand_links
WHERE timestamp >= NOW() - INTERVAL '30' DAY AND blob1 != 'test'
GROUP BY index1, blob1
ORDER BY requests DESC
FORMAT JSON
