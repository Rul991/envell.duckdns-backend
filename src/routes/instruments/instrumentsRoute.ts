import Elysia from 'elysia'
import type { Instrument } from '../../types/instruments'
import { DEV_MODE } from '../../consts/env'
import InstrumentUtils from '../../utils/files/InstrumentUtils'
import { MIN_INSTRUMENTS_FOR_CACHE } from '../../consts/instruments'

export default new Elysia({
    prefix: '/instruments'
})
    .state('instruments', [] as Instrument[])
    .get(
        '/',
        async ({
            store
        }) => {
            const currentInstruments = store?.instruments ?? []
            const hasCache = DEV_MODE == 'prod' && currentInstruments.length >= MIN_INSTRUMENTS_FOR_CACHE
            if (!hasCache) {
                store.instruments = await InstrumentUtils.parse()
            }

            return store.instruments
        }
    )