import Elysia from 'elysia'
import { join } from 'path'
import { INSTRUMENTS_FOLDER, LOGO_FILE } from '../../consts/filenames'

export default new Elysia({
    prefix: '/logo'
})
    .get(
        '/:instrument',
        async ({
            params,
            status
        }) => {
            const {
                instrument
            } = params

            const file = Bun.file(
                join(INSTRUMENTS_FOLDER, instrument, LOGO_FILE)
            )

            if(await file.exists()) {
                return file
            }

            return status(404)
        }
    )