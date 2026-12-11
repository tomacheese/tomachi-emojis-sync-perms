import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()

/**
 * リポジトリルートのファイルを読み込み、正規表現の 1 番目のキャプチャ (pnpm の版) を返す
 *
 * @param file ルートからの相対パス
 * @param pattern 版をキャプチャする正規表現
 * @returns pnpm の版。見つからない場合は null
 */
function readVersion(file: string, pattern: RegExp): string | null {
  const content = fs.readFileSync(path.join(root, file), 'utf8')
  return pattern.exec(content)?.[1] ?? null
}

describe('pnpm version pins', () => {
  it('uses the same pnpm version in package.json, Dockerfile and devcontainer', () => {
    const packageManager = readVersion(
      'package.json',
      /"packageManager":\s*"pnpm@(\d+\.\d+\.\d+)/
    )
    const dockerfile = readVersion(
      'Dockerfile',
      /^FROM ghcr\.io\/pnpm\/pnpm:(\d+\.\d+\.\d+)-alpine AS pnpm$/m
    )
    const devcontainer = readVersion(
      '.devcontainer/devcontainer.json',
      /npm install -g pnpm@(\d+\.\d+\.\d+)/
    )

    expect(packageManager).not.toBeNull()
    expect({ dockerfile, devcontainer }).toEqual({
      dockerfile: packageManager,
      devcontainer: packageManager,
    })
  })
})
