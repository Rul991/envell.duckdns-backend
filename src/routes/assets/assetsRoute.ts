import Elysia from 'elysia'
import { join } from 'node:path'
import { ASSETS_FOLDER, INSTRUMENTS_FOLDER } from '../../consts/filenames'

export default new Elysia({
    prefix: '/assets'
})
    .get(
        '/*',
        async ({
            params,
            headers,
            status
        }) => {
            const referer = headers?.referer
            const host = headers?.host

            if(!(referer && host)) {
                return status(400)
            }

            const basename = params['*']
            const rawDirname = referer.split(host)[1]
            const dirname = rawDirname == '/' ?
                '/index' :
                rawDirname ?? ''

            const path = join(
                INSTRUMENTS_FOLDER,
                dirname,
                ASSETS_FOLDER,
                basename
            )

            const file = Bun.file(path)
            if(await file.exists()) {
                return file
            }

            return status(404)
        }
    )