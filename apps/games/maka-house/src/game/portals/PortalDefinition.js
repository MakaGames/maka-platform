export default class PortalDefinition {
  constructor({
    id,
    label,
    targetGame,
    targetVariant,
    targetUrl,
    art,
    frame,
  }) {
    this.id = id;
    this.label = label;
    this.targetGame = targetGame;
    this.targetVariant = targetVariant;
    this.targetUrl = targetUrl;
    this.art = art;
    this.frame = frame;
  }
}
