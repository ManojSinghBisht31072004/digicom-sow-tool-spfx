let _graphClientFactory = null

export function setGraphClientFactory(factory) {
  _graphClientFactory = factory
}

export async function getGraphClient() {
  if (!_graphClientFactory) throw new Error('Graph client factory not set')
  return _graphClientFactory.getClient('3')
}