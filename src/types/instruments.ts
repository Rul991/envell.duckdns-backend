import type z from 'zod'
import type { instrumentMetadataSchema } from '../schemas/zod/instruments'

export type InstrumentMetadata = z.infer<typeof instrumentMetadataSchema>

export type Instrument = {
    id: string
    metadata?: InstrumentMetadata
    hasLogo: boolean
}