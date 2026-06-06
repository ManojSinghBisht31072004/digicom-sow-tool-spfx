const DEFAULTS = {
  clientExpectations: '',
  controlRequirements: '',
  audioRequirements: '',
  cameraRequirements: '',
  blindsPeripheral: '',
  projectBackground: '',
  targetDeliveryDate: '',
  indicativeScale: '',
  remoteMonitoring: false,
  meContractor: false,
  itContractor: false,
  mainContractor: false,
  architect: false,
  salesEngineerName: '',
  salesEngineerEmail: '',
  projectManagerName: '',
  projectManagerEmail: '',
  clientContactName: '',
  clientContactEmail: '',
  clientITName: '',
  clientITEmail: '',
}

export function parseProjectFields(raw) {
  if (!raw) return { ...DEFAULTS }
  try {
    return { ...DEFAULTS, ...JSON.parse(raw) }
  } catch {
    return { ...DEFAULTS }
  }
}

export function serialiseProjectFields(fields) {
  return JSON.stringify(fields)
}