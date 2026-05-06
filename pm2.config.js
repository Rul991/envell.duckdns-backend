module.exports = {
    apps: [{
        name: 'envell.duckdns',
        script: 'src/app/index.ts',
        interpreter: 'bun',
        watch: false,
        instances: 1,
        exec_mode: 'fork',
        time: true,
    }]
}