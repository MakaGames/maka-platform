const EPSILON = 0.0001;

function segmentLength(a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return Math.hypot(dx, dy);
}

function cumulativeLengths(points) {
  const result = [0];
  for (let i = 1; i < points.length; i += 1) {
    result.push(result[i - 1] + segmentLength(points[i - 1], points[i]));
  }
  return result;
}

function pointAtDistance(points, distanceFromStart) {
  const lengths = cumulativeLengths(points);
  const cappedDistance = Math.max(0, Math.min(distanceFromStart, lengths.slice(-1)[0]));

  for (let i = 1; i < points.length; i += 1) {
    const segmentStart = lengths[i - 1];
    const segmentEnd = lengths[i];
    if (cappedDistance + EPSILON < segmentStart || cappedDistance - EPSILON > segmentEnd) {
      continue;
    }

    const segmentRatio = segmentEnd === segmentStart
      ? 0
      : (cappedDistance - segmentStart) / (segmentEnd - segmentStart);

    return {
      x: points[i - 1].x + (points[i].x - points[i - 1].x) * segmentRatio,
      y: points[i - 1].y + (points[i].y - points[i - 1].y) * segmentRatio,
    };
  }

  return points[points.length - 1];
}

export function calculateLaneAnchor(start, end) {
  return {
    x: (start.x + end.x) / 2,
    y: (start.y + end.y) / 2,
  };
}

export function balanceSpawnsAroundAnchor({
  anchor,
  bluePath,
  redPath,
  minionSpeed = 325,
}) {
  if (!anchor) {
    throw new Error('Expected an anchor point for the lane');
  }

  if (!Array.isArray(bluePath) || !Array.isArray(redPath)) {
    throw new Error('Both bluePath and redPath must be arrays of points');
  }

  if (bluePath.length < 2 || redPath.length < 2) {
    throw new Error('Each path must include at least an anchor point and one additional point');
  }

  const ensureAnchorAtStart = (path, label) => {
    const [first] = path;
    if (Math.abs(first.x - anchor.x) > EPSILON || Math.abs(first.y - anchor.y) > EPSILON) {
      throw new Error(`${label} must start at the shared anchor point`);
    }
  };

  ensureAnchorAtStart(bluePath, 'bluePath');
  ensureAnchorAtStart(redPath, 'redPath');

  const blueLengths = cumulativeLengths(bluePath);
  const redLengths = cumulativeLengths(redPath);

  const blueTotal = blueLengths[blueLengths.length - 1];
  const redTotal = redLengths[redLengths.length - 1];

  const balancedTravel = Math.min(blueTotal, redTotal);

  const blueSpawn = pointAtDistance(bluePath, balancedTravel);
  const redSpawn = pointAtDistance(redPath, balancedTravel);

  return {
    anchor,
    travelDistance: balancedTravel,
    travelTime: balancedTravel / minionSpeed,
    spawns: {
      blue: blueSpawn,
      red: redSpawn,
    },
  };
}

export { pointAtDistance };
