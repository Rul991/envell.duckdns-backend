import { readdir } from 'fs/promises'
import type { Instrument } from '../../types/instruments'
import { INDEX_FILE, INSTRUMENTS_FOLDER, LOGO_FILE, METADATA_FILE } from '../../consts/filenames'
import { join } from 'path'
import { instrumentMetadataSchema } from '../../schemas/zod/instruments'
import ExceptionUtils from '../exceptions/ExceptionUtils'

export default class InstrumentUtils {
    private static async _parseMetadata(path: string, name: string) {
        return await ExceptionUtils.handle(
            async () => {
                const metadataFile = Bun.file(
                    join(path, name, METADATA_FILE)
                )
                const metadata = await metadataFile.json()
                const parseResult = instrumentMetadataSchema.safeParse(metadata)

                if (parseResult.success) {
                    return parseResult.data
                }

                return undefined
            },
        )
    }

    private static async _loadLogo(path: string, name: string) {
        return await ExceptionUtils.handle(
            async () => {
                const logoFile = Bun.file(
                    join(path, name, LOGO_FILE)
                )

                return await logoFile.exists()
            },
            false
        )
    }

    static async parse(path = INSTRUMENTS_FOLDER): Promise<Instrument[]> {
        try {
            const dirs = await readdir(
                path,
                {
                    withFileTypes: true
                }
            )

            const result: Instrument[] = []

            for (const dir of dirs) {
                const name = dir.name
                const isDirectory = dir.isDirectory()

                if (!isDirectory) {
                    continue
                }

                const indexFile = Bun.file(
                    join(path, name, INDEX_FILE)
                )
                if (!await indexFile.exists()) {
                    continue
                }

                const metadata = await this._parseMetadata(
                    path,
                    name
                )
                const hasLogo = await this._loadLogo(path, name)

                result.push({
                    id: name,
                    metadata,
                    hasLogo
                })
            }

            return result
        }
        catch (e) {
            console.error(e)
            return []
        }
    }
}