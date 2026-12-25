/* eslint-disable no-restricted-imports */

import { createContentLoader } from 'vitepress'
import {
  clearCommandDefinition,
  normalizeCommand,
  readCommandDefinition,
  type CommandDefinition,
} from '../src/Terminal/Command'

declare const data: CommandDefinition[]

export { data }

export default createContentLoader<CommandDefinition[]>('./**/*.md', {
  transform(pages) {
    const commands: CommandDefinition[] = [
      clearCommandDefinition,
      readCommandDefinition,
    ]
    const registeredCommands = new Map<string, string>([
      [
        normalizeCommand(clearCommandDefinition.command),
        'the built-in clear command',
      ],
      [
        normalizeCommand(readCommandDefinition.command),
        'the built-in read command',
      ],
    ])

    pages.forEach((page) => {
      const pageCommands: unknown = page.frontmatter.command
      const pageCommandDescription: unknown = page.frontmatter.command_description
      const pageCommandPublic: unknown = page.frontmatter.command_public
      const pageCommandUrls: unknown = page.frontmatter.command_urls

      if (pageCommands === undefined) {
        return
      }

      if (!Array.isArray(pageCommands) || 0 === pageCommands.length) {
        throw new Error(`The "command" frontmatter in ${page.url} must be a non-empty array.`)
      }

      if (pageCommandPublic !== undefined && 'boolean' !== typeof pageCommandPublic) {
        throw new Error(`The "command_public" frontmatter in ${page.url} must be a boolean.`)
      }

      if (
        pageCommandDescription !== undefined &&
        ('string' !== typeof pageCommandDescription || '' === pageCommandDescription.trim())
      ) {
        throw new Error(`The "command_description" frontmatter in ${page.url} must be a non-empty string.`)
      }

      if (true === pageCommandPublic && pageCommandDescription === undefined) {
        throw new Error(`Public commands in ${page.url} must define "command_description" frontmatter.`)
      }

      if (
        pageCommandUrls !== undefined &&
        ('object' !== typeof pageCommandUrls || null === pageCommandUrls || Array.isArray(pageCommandUrls))
      ) {
        throw new Error(`The "command_urls" frontmatter in ${page.url} must be an object.`)
      }

      const commandUrls = pageCommandUrls as Record<string, unknown> | undefined

      pageCommands.forEach((pageCommand: unknown, index: number) => {
        if ('string' !== typeof pageCommand || '' === pageCommand.trim()) {
          throw new Error(`Every command in ${page.url} must be a non-empty string.`)
        }

        const command = pageCommand.trim()
        const normalizedCommand = normalizeCommand(command)
        const registeredUrl = registeredCommands.get(normalizedCommand)
        const commandUrl = commandUrls?.[command]

        if (registeredUrl !== undefined) {
          throw new Error(`The command "${command}" is registered by both ${registeredUrl} and ${page.url}.`)
        }

        if (
          commandUrl !== undefined &&
          ('string' !== typeof commandUrl || !commandUrl.startsWith('/') || commandUrl.startsWith('//'))
        ) {
          throw new Error(`The URL for "${command}" in ${page.url} must be an internal absolute path.`)
        }

        registeredCommands.set(normalizedCommand, page.url)
        commands.push({
          type: 'navigation',
          command,
          url: commandUrl ?? page.url,
          description: 'string' === typeof pageCommandDescription ? pageCommandDescription.trim() : null,
          isPrimary: 0 === index,
          isPublic: true === pageCommandPublic,
        })
      })

      if (commandUrls !== undefined && Object.keys(commandUrls).some((command) => !pageCommands.includes(command))) {
        throw new Error(`Every key in the "command_urls" frontmatter in ${page.url} must match a registered command.`)
      }
    })

    return commands.sort((commandA, commandB) => commandA.command.localeCompare(commandB.command))
  },
})
