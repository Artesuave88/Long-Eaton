"""Create approximate postcode pins from public OSM XML extracts, without geocoding requests.
Usage: python3 scripts/import-map-locations.py /path/to/public-map.osm [...]
Download area extracts from https://api.openstreetmap.org/api/0.6/map?bbox=west,south,east,north
Coordinates are representative postcode areas, never verified business entrances.
"""
import collections
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

points_by_postcode = collections.defaultdict(dict)
for filename in sys.argv[1:]:
    root = ET.parse(filename).getroot()
    nodes = {x.get('id'): (float(x.get('lat')), float(x.get('lon'))) for x in root.findall('node')}
    for element in root:
        tags = {tag.get('k'): tag.get('v') for tag in element.findall('tag')}
        postcode = tags.get('addr:postcode', '').upper()
        if not postcode:
            continue
        points = [nodes[nd.get('ref')] for nd in element.findall('nd') if nd.get('ref') in nodes]
        coord = nodes.get(element.get('id')) if element.tag == 'node' else tuple(sum(p[i] for p in points) / len(points) for i in range(2)) if points else None
        if coord:
            points_by_postcode[postcode][element.tag + '/' + element.get('id')] = coord
if not points_by_postcode:
    raise SystemExit('No postcode coordinates found; supply public OSM XML extracts.')
source = Path('src/lib/data/businesses.ts').read_text() + Path('src/lib/data/imported/duchess-theatre.json').read_text()
postcodes = {}
for code in sorted(set(re.findall(r'NG\d{1,2}\s\d[A-Z]{2}', source))):
    points = list(points_by_postcode[code].values())
    if points:
        postcodes[code] = { 'lat': round(sum(p[0] for p in points) / len(points), 6), 'lng': round(sum(p[1] for p in points) / len(points), 6) }
output = {'source': 'https://www.openstreetmap.org/copyright', 'precision': 'Approximate postcode area derived from public OpenStreetMap addresses', 'postcodes': postcodes}
Path('src/lib/data/imported/map-postcodes.json').write_text(json.dumps(output, indent=2) + '\n')
print(f'Saved {len(postcodes)} public postcode areas.')
