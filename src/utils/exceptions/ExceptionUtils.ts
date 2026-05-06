import { LOG_IN_CONSOLE } from '../../consts/env'

export default class ExceptionUtils {
    static async handle<T, D = undefined>(
        cb: () => Promise<T> | T,
        defaultValue: D = undefined as D
    ) {
        try {
            return await cb()
        }
        catch (e) {
            if (LOG_IN_CONSOLE) {
                console.error(e)
            }
            return defaultValue
        }
    }
}