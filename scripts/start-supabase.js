import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import process from 'node:process'

function readSupabaseUrlFromEnvFile() {
    let contents
    try {
        contents = readFileSync(new URL('../.env.local', import.meta.url), 'utf8')
    } catch (error) {
        if (error.code === 'ENOENT') return ''
        throw error
    }

    const line = contents.split(/\r?\n/).find((entry) => /^\s*(?:export\s+)?VITE_SUPABASE_URL\s*=/.test(entry))
    if (!line) return ''

    let value = line.replace(/^\s*(?:export\s+)?VITE_SUPABASE_URL\s*=\s*/, '').trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1)
    } else {
        value = value.replace(/\s+#.*$/, '').trim()
    }

    return value
}

const supabaseUrl = process.env.VITE_SUPABASE_URL || readSupabaseUrlFromEnvFile() || 'http://127.0.0.1:54321'
const authExternalUrl = new URL(supabaseUrl)
const isCodespacesApiUrl = authExternalUrl.hostname.endsWith('-54321.app.github.dev')
if (isCodespacesApiUrl) {
    authExternalUrl.hostname = authExternalUrl.hostname.replace(/-54321\.app\.github\.dev$/, '-5173.app.github.dev')
    authExternalUrl.pathname = '/supabase/auth/v1'
} else {
    authExternalUrl.pathname = '/auth/v1'
}
authExternalUrl.search = ''
authExternalUrl.hash = ''

const command = process.platform === 'win32' ? 'npx.cmd' : 'npx'
const result = spawnSync(command, ['supabase', 'start'], {
    env: {
        ...process.env,
        SUPABASE_AUTH_EXTERNAL_URL: authExternalUrl.toString().replace(/\/$/, ''),
    },
    stdio: 'inherit',
})

if (result.error) throw result.error
process.exitCode = result.status ?? 1
