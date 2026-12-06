import { CapRoverModels } from '../dist'

// The public Pro alert contract must track events accepted by CapRover.
const lowDiskAlert: CapRoverModels.ProAlertConfig = {
    event: CapRoverModels.ProAlertEvent.LowDiskSpace,
    action: { actionType: CapRoverModels.ProAlertActionType.email },
}

const proConfig: CapRoverModels.IProConfig = { alerts: [lowDiskAlert] }
const event: CapRoverModels.ProAlertEvent = proConfig.alerts[0].event

// @ts-expect-error Unknown Pro alert events must not be accepted.
const invalidEvent: CapRoverModels.ProAlertEvent = 'NotAnAlertEvent'

void [event, invalidEvent]
