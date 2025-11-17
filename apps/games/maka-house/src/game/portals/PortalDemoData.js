import PortalDefinition from './PortalDefinition.js';

const portalDemoData = [
  new PortalDefinition({
    id: 'moba-arena',
    label: 'MOBA Arena',
    targetGame: 'maka-moba',
    targetVariant: 'arena-prototype',
    targetUrl: 'https://example.com/moba-arena',
    art: '🛡️',
    frame: 'gold',
  }),
  new PortalDefinition({
    id: 'mmorpg-dungeon',
    label: 'MMORPG Dungeon',
    targetGame: 'maka-mmorpg',
    targetVariant: 'dungeon-crawl',
    targetUrl: 'https://example.com/mmorpg-dungeon',
    art: '🐉',
    frame: 'silver',
  }),
  new PortalDefinition({
    id: 'party-board',
    label: 'Party Board',
    targetGame: 'maka-party',
    targetVariant: 'party-board',
    targetUrl: 'https://example.com/party-board',
    art: '🎉',
    frame: 'neon',
  }),
];

export default portalDemoData;
