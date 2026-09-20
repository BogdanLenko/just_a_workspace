export interface IInputParser {
  inputString: string,
  config?: {
    descriptionFlag?: string,
    tagFlag?: string,
    priorityFlag?: string,
    universalStopFlag?: string
  }
}

export interface IParserConfig {
  descriptionFlag: string,
  tagFlag: string,
  priorityFlag: string,
  universalStopFlag: string
}

const defaultConfig = {
  descriptionFlag: '>',
  tagFlag: '#',
  priorityFlag: '!',
  universalStopFlag: ' ',
}

interface IParserOutput {
  value: string | null,
  indexes: [number, number]
}

export const inputParser = (args: IInputParser) => {

  const config: IParserConfig = {
    descriptionFlag: args.config?.descriptionFlag
      ?? defaultConfig.descriptionFlag,
    priorityFlag: args.config?.priorityFlag
      ?? defaultConfig.priorityFlag,
    tagFlag: args.config?.tagFlag
      ?? defaultConfig.tagFlag,
    universalStopFlag: args.config?.universalStopFlag
      ?? defaultConfig.universalStopFlag,
    }

  const symbolArray = [...args.inputString]

  const priority: IParserOutput = {
    value: null,
    indexes: [0, 0]
  }
  const tags: IParserOutput[] = []
  const description: IParserOutput = {
    value: null,
    indexes: [0, 0]
  }

  symbolArray.forEach((symbol, i) => {
    if (symbol === config.priorityFlag) {
      priority.indexes[0] = i
      for (
        let j = i;
        symbolArray[j]
        !== config.universalStopFlag
        && j < symbolArray.length;
        j++
      ) {
        priority.indexes[1] = j + 1
      }
      priority.value = args.inputString.slice(
        priority.indexes[0] + 1,
        priority.indexes[1]
      )
    }
  })

  return {tags, priority, description}

}
