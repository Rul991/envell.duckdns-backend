import { object, string } from 'zod'

export const instrumentMetadataSchema = object({
    name: string(),
    description: string(),
    tags: string().array().optional()
})