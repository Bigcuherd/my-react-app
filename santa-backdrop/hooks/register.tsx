import type { Register, ThemeSetArgs } from 'claude-code'

import { SCENE } from './scene'

// Only the background: the app keeps its own colors.
const LOOK: ThemeSetArgs = {
  backdrop: { scene: 'santa-room', glass: { blur: 2, tint: '#000000', opacity: 0.5 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'santa-room') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A darkened Christmas living room with a tree and a fireplace" />
  })
}
